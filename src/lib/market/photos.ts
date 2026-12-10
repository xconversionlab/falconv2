const MAX_EDGE = 960;
const MAX_CHARS = 160_000;
const MAX_FILE_BYTES = 30 * 1024 * 1024;
const ACCEPTED = /^(image\/(jpeg|jpg|png|webp)|application\/octet-stream|)$/i;

export async function filesToPhotos(files: File[], already: number, limit = 4) {
  const room = Math.max(0, limit - already);
  const photos: string[] = [];
  const failures: string[] = [];
  let skipped = 0;
  for (const file of files) {
    if (photos.length >= room) { skipped++; continue; }
    if (!ACCEPTED.test(file.type) || !file.size || file.size > MAX_FILE_BYTES) {
      failures.push(file.name || "Unnamed photo");
      continue;
    }
    try { photos.push(await compressPhoto(file)); }
    catch { failures.push(file.name || "Unnamed photo"); }
  }
  return { photos, skipped, failures };
}

async function decodePhoto(file: File): Promise<{ source: CanvasImageSource; width: number; height: number; release: () => void }> {
  if (typeof createImageBitmap === "function") {
    try {
      const bitmap = await createImageBitmap(file);
      return { source: bitmap, width: bitmap.width, height: bitmap.height, release: () => bitmap.close() };
    } catch { /* Older or device-specific Android WebViews can reject otherwise valid photos. */ }
  }
  const url = URL.createObjectURL(file);
  const image = new Image();
  try {
    await new Promise<void>((resolve, reject) => {
      image.onload = () => resolve();
      image.onerror = () => reject(new Error("Could not read photo"));
      image.src = url;
    });
    return { source: image, width: image.naturalWidth, height: image.naturalHeight, release: () => URL.revokeObjectURL(url) };
  } catch (error) {
    URL.revokeObjectURL(url);
    throw error;
  }
}

async function compressPhoto(file: File) {
  const decoded = await decodePhoto(file);
  try {
    if (!decoded.width || !decoded.height) throw new Error("Invalid photo dimensions");
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Could not read that photo");
    let edge = MAX_EDGE;
    while (edge >= 240) {
      const scale = Math.min(1, edge / Math.max(decoded.width, decoded.height));
      canvas.width = Math.max(1, Math.round(decoded.width * scale));
      canvas.height = Math.max(1, Math.round(decoded.height * scale));
      context.fillStyle = "#fff";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(decoded.source, 0, 0, canvas.width, canvas.height);
      for (const quality of [0.78, 0.65, 0.5, 0.36]) {
        const result = canvas.toDataURL("image/jpeg", quality);
        if (result.startsWith("data:image/jpeg;base64,") && result.length <= MAX_CHARS) return result;
      }
      edge = Math.floor(edge * 0.75);
    }
    throw new Error("Photo could not be compressed");
  } finally { decoded.release(); }
}
