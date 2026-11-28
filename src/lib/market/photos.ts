const MAX_EDGE = 960;
const MAX_CHARS = 160_000;

export async function filesToPhotos(files: File[], already: number, limit = 4) {
  const room = Math.max(0, limit - already);
  const picked = files.filter((file) => file.type.startsWith("image/")).slice(0, room);
  const photos: string[] = [];
  for (const file of picked) {
    photos.push(await compressPhoto(file));
  }
  return { photos, skipped: files.length - picked.length };
}

async function compressPhoto(file: File) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height));
  const width = Math.max(1, Math.round(bitmap.width * scale));
  const height = Math.max(1, Math.round(bitmap.height * scale));
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) {
    bitmap.close();
    throw new Error("Could not read that photo");
  }
  context.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();
  let quality = 0.72;
  let url = canvas.toDataURL("image/jpeg", quality);
  while (url.length > MAX_CHARS && quality > 0.45) {
    quality -= 0.08;
    url = canvas.toDataURL("image/jpeg", quality);
  }
  return url;
}
