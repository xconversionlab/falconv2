import { test } from "node:test";
import assert from "node:assert/strict";
import { filesToPhotos } from "./photos.ts";

test("invalid files are rejected individually and limits are enforced", async () => {
  const invalid = new File(["not an image"], "invalid.txt", { type: "text/plain" });
  const result = await filesToPhotos([invalid], 0);
  assert.deepEqual(result.photos, []);
  assert.deepEqual(result.failures, ["invalid.txt"]);
  assert.equal((await filesToPhotos([invalid], 4)).skipped, 1);
});

test("successful photos survive a corrupt selection, and output is bounded", async () => {
  const oldBitmap = globalThis.createImageBitmap;
  const oldDocument = globalThis.document;
  const oldImage = globalThis.Image;
  let released = 0;
  try {
    Object.assign(globalThis, {
      createImageBitmap: async (file: File) => {
        if (file.name === "bad.jpg") throw new Error("decode failed");
        return { width: 1920, height: 1080, close: () => released++ };
      },
      Image: class { set src(_url: string) { this.onerror?.(); } onerror?: () => void; },
      document: { createElement: () => ({
        width: 0, height: 0,
        getContext: () => ({ fillRect() {}, drawImage() {} }),
        toDataURL: (_type: string, quality: number) => "data:image/jpeg;base64," + "A".repeat(quality > 0.5 ? 170_000 : 100),
      }) },
    });
    const make = (name: string) => new File(["photo"], name, { type: "image/jpeg" });
    const result = await filesToPhotos([make("bad.jpg"), make("good.jpg"), make("extra.jpg")], 3);
    assert.equal(result.photos.length, 1);
    assert.ok(result.photos[0].length <= 160_000);
    assert.deepEqual(result.failures, ["bad.jpg"]);
    assert.equal(result.skipped, 1);
    assert.equal(released, 1);
  } finally {
    Object.assign(globalThis, { createImageBitmap: oldBitmap, document: oldDocument, Image: oldImage });
  }
});
