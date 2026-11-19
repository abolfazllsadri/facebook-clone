import { auth } from "@/auth";
import { storage } from "@/lib/appwrite/server";
import { AppwriteException } from "node-appwrite";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ imageId: string }> },
) {
  const session = await auth();

  if (!session?.user)
    return new Response("You must be logged in", { status: 401 });

  const { imageId } = await params;
  const bucketId = process.env.APPWRITE_POST_IMAGES_BUCKET_ID!;

  try {
    const [meta, file] = await Promise.all([
      storage.getFile({ bucketId, fileId: imageId }),
      storage.getFileView({ bucketId, fileId: imageId }),
    ]);

    if (!meta.mimeType.startsWith("image/"))
      return new Response("Not an image", { status: 415 });

    return new Response(file, {
      headers: {
        "Content-Type": meta.mimeType,
        "Cache-Control": "private, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    if (error instanceof AppwriteException && error.code === 404)
      return new Response("Image not found", { status: 404 });

    console.error("Failed to get image:", error);

    return new Response("Failed to load image", { status: 500 });
  }
}
