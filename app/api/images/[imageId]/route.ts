import { getImage } from "@/lib/data-service/images";
import { NotFoundError, UnauthorizedError } from "@/lib/errors";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ imageId: string }> },
) {
  const { imageId } = await params;

  try {
    const { data, mimeType } = await getImage(imageId);

    if (!mimeType.startsWith("image/"))
      return new Response("Not an image", { status: 415 });

    return new Response(data, {
      headers: {
        "Content-Type": mimeType,
        "Cache-Control": "private, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    if (error instanceof UnauthorizedError)
      return new Response("Unauthorized", { status: 401 });

    if (error instanceof NotFoundError)
      return new Response("Image not found", { status: 404 });

    console.error("Failed to get image:", error);

    return new Response("Failed to load image", { status: 500 });
  }
}
