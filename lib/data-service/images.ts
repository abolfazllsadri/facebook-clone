import "server-only";
import { ID } from "node-appwrite";
import { InputFile } from "node-appwrite/file";
import { storage } from "@/lib/appwrite/client";
import { IMAGES_BUCKET_ID } from "@/lib/appwrite/config";
import { isNotFound } from "@/lib/appwrite/errors";
import { NotFoundError } from "@/lib/errors";
import { requireUser } from "@/lib/session";

/** Returns the id of the stored file */
export async function uploadImage(file: File) {
  await requireUser();

  const uploaded = await storage.createFile({
    bucketId: IMAGES_BUCKET_ID,
    fileId: ID.unique(),
    file: InputFile.fromBuffer(
      Buffer.from(await file.arrayBuffer()),
      file.name,
    ),
  });

  return uploaded.$id;
}

export async function deleteImage(imageId: string) {
  await requireUser();

  await storage.deleteFile({ bucketId: IMAGES_BUCKET_ID, fileId: imageId });
}

export async function getImage(imageId: string) {
  await requireUser();

  try {
    // Metadata (for the content type) and the file itself, fetched together
    const [meta, data] = await Promise.all([
      storage.getFile({ bucketId: IMAGES_BUCKET_ID, fileId: imageId }),
      storage.getFileView({ bucketId: IMAGES_BUCKET_ID, fileId: imageId }),
    ]);

    return { data, mimeType: meta.mimeType };
  } catch (error) {
    if (isNotFound(error)) throw new NotFoundError("Image not found.");

    throw error;
  }
}
