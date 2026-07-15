import { randomUUID } from "crypto";
import { put, del } from "@vercel/blob";
import {
  ACCEPTED_IMAGE_TYPES,
  MAX_IMAGE_SIZE_BYTES,
  MAX_IMAGES,
} from "./validation/request";

// All uploaded images (customer inspiration photos + admin gallery photos) are
// stored in Vercel Blob rather than the local filesystem, so they persist on a
// serverless host. Blob needs BLOB_READ_WRITE_TOKEN in the environment (Vercel
// injects it automatically once a Blob store is linked to the project).

export type StoredImage = { storedUrl: string; originalFilename: string };

export function validateImageFiles(files: File[]): string | null {
  if (files.length > MAX_IMAGES) {
    return `Please attach at most ${MAX_IMAGES} photographs.`;
  }
  for (const file of files) {
    if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
      return `${file.name} is not a supported image format (JPG, PNG or WEBP only).`;
    }
    if (file.size > MAX_IMAGE_SIZE_BYTES) {
      return `${file.name} is too large (8MB max per photo).`;
    }
  }
  return null;
}

function extensionFor(mimeType: string): string {
  switch (mimeType) {
    case "image/png":
      return ".png";
    case "image/webp":
      return ".webp";
    default:
      return ".jpg";
  }
}

// Customer inspiration photos. Stored under an unguessable, unlisted Blob path.
// (Blob URLs are public-if-you-have-the-link but are never enumerable and are
// only ever surfaced inside the authenticated admin — an acceptable trade-off
// for cake-inspiration photos; swap to private Blob if that changes.)
export async function storeRequestImages(
  requestId: string,
  files: File[]
): Promise<StoredImage[]> {
  const stored: StoredImage[] = [];
  for (const file of files) {
    const key = `requests/${requestId}/${randomUUID()}${extensionFor(file.type)}`;
    const blob = await put(key, file, { access: "public", addRandomSuffix: false });
    stored.push({ storedUrl: blob.url, originalFilename: file.name });
  }
  return stored;
}

// Gallery photos are genuinely public site assets.
export async function storeGalleryImage(file: File): Promise<string> {
  const key = `gallery/${randomUUID()}${extensionFor(file.type)}`;
  const blob = await put(key, file, { access: "public", addRandomSuffix: false });
  return blob.url;
}

export async function deleteGalleryImage(imageUrl: string): Promise<void> {
  // Seeded gallery items point at bundled /images/... assets, not Blob — skip.
  if (!imageUrl.includes(".blob.vercel-storage.com")) return;
  await del(imageUrl).catch(() => {});
}
