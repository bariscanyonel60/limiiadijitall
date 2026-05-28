const ALLOWED_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/avif",
]);

const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024;

export function validateImageUpload(file: File) {
  if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
    throw new Error("Yalnızca JPEG, PNG, WebP, GIF veya AVIF görselleri yüklenebilir.");
  }

  if (file.size > MAX_IMAGE_SIZE_BYTES) {
    throw new Error("Görsel boyutu en fazla 5 MB olabilir.");
  }
}
