export const MAX_CONTENT_LENGTH = 2000;
export const MAX_COMMENT_LENGTH = 1000;
// Vercel rejects request bodies above ~4.5MB, so stay below it
export const MAX_IMAGE_SIZE = 4 * 1024 * 1024;
export const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
];

export const MIN_SEARCH_LENGTH = 2;

export const MAX_BIO_LENGTH = 160;

/** Appwrite row ids are at most 36 characters */
export function isValidId(id: unknown): id is string {
  return typeof id === "string" && id.length > 0 && id.length <= 36;
}

export function validateImage(image: File) {
  if (!ALLOWED_IMAGE_TYPES.includes(image.type))
    return "Only JPG, PNG, WebP or GIF images are allowed.";

  if (image.size > MAX_IMAGE_SIZE) return "The image must be under 4 MB.";

  return null;
}

/** Returns an error message, or null when the input is valid */
export function validatePostInput(content: string, image: File | null) {
  if (!content && !image) return "Write something or add a photo.";

  if (content.length > MAX_CONTENT_LENGTH)
    return `Posts can be at most ${MAX_CONTENT_LENGTH} characters.`;

  return image ? validateImage(image) : null;
}

/** Returns an error message, or null when the comment is valid */
export function validateComment(content: string) {
  if (!content) return "Write a comment first.";

  if (content.length > MAX_COMMENT_LENGTH)
    return `Comments can be at most ${MAX_COMMENT_LENGTH} characters.`;

  return null;
}

/** Only the text can change, the photo stays as it is */
export function validateEditedContent(content: string, hasImage: boolean) {
  if (!content && !hasImage) return "Write something or keep the photo.";

  if (content.length > MAX_CONTENT_LENGTH)
    return `Posts can be at most ${MAX_CONTENT_LENGTH} characters.`;

  return null;
}

// A bio is one line: any run of spaces and new lines becomes a single space
export function normalizeBio(bio: string) {
  return bio.replace(/\s+/g, " ").trim();
}

export function validateBio(bio: string) {
  return bio.length > MAX_BIO_LENGTH
    ? `Bio can be at most ${MAX_BIO_LENGTH} characters.`
    : null;
}
