// Same limits as the backend (waggom-backend/src/utils/upload.ts).
const TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];
const MAX_BYTES = 5 * 1024 * 1024;

/** Returns a message if the file cannot be uploaded, otherwise null. */
export function checkImageFile(file: File): string | null {
  if (!TYPES.includes(file.type)) return "Please choose a JPG, PNG, WEBP or GIF image.";
  if (file.size > MAX_BYTES) return "This image is larger than 5 MB. Please choose a smaller one.";
  return null;
}
