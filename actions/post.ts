"use server";

import { auth } from "@/auth";
import { InputFile } from "node-appwrite/file";
import { ID } from "node-appwrite";
import { revalidatePath } from "next/cache";
import { storage, tablesDB } from "@/lib/appwrite/server";
import { validatePostInput } from "@/lib/validation";
import { deleteLikesOfPost } from "@/lib/data-service/likes";
import { deleteCommentsOfPost } from "@/lib/data-service/comments";
import type { PostRecord } from "@/lib/types";

const databaseId = process.env.APPWRITE_DATABASE_ID!;
const postsTableId = process.env.APPWRITE_POSTS_TABLE_ID!;
const imagesBucketId = process.env.APPWRITE_POST_IMAGES_BUCKET_ID!;

function refreshPage() {
  revalidatePath("/", "layout");
}

type CreatePostResult =
  { success: true; post: PostRecord } | { success: false; error: string };

export async function createPost(
  formData: FormData,
): Promise<CreatePostResult> {
  const session = await auth();
  if (!session?.user) return { success: false, error: "Please sign in again." };

  const content = formData.get("content")?.toString()?.trim();
  const image = formData.get("image");
  const file = image instanceof File && image.size > 0 ? image : null;

  const validationError = validatePostInput(content, file);
  if (validationError) return { success: false, error: validationError };

  let imageId: string | null = null;

  try {
    if (file) {
      const uploadedFile = await storage.createFile({
        bucketId: imagesBucketId,
        fileId: ID.unique(),
        file: InputFile.fromBuffer(
          Buffer.from(await file.arrayBuffer()),
          file.name,
        ),
      });

      imageId = uploadedFile.$id;
    }

    const post = await tablesDB.createRow({
      databaseId,
      tableId: postsTableId,
      rowId: ID.unique(),
      data: { userId: session.user.id, content, imageId },
    });

    refreshPage();

    return {
      success: true,
      post: {
        id: post.$id,
        userId: post.userId,
        content: post.content,
        imageId: post.imageId,
        createdAt: post.$createdAt,
      },
    };
  } catch (error) {
    console.error("Failed to create post:", error);

    // Remove the uploaded image if the post itself was not saved
    if (imageId) {
      await storage
        .deleteFile({
          bucketId: imagesBucketId,
          fileId: imageId,
        })
        .catch(() => {});
    }

    return {
      success: false,
      error: "Could not create the post. Please try again.",
    };
  }
}

export async function deletePost(postId: string) {
  const session = await auth();
  if (!session?.user) throw new Error("You must be logged in");

  const post = await tablesDB.getRow({
    databaseId,
    tableId: postsTableId,
    rowId: postId,
  });

  // Only the author can delete their own post
  if (post.userId !== session.user.id) throw new Error("Forbidden");

  await tablesDB.deleteRow({
    databaseId,
    tableId: postsTableId,
    rowId: postId,
  });

  // Remove the post's likes too
  await deleteLikesOfPost(postId).catch((error) =>
    console.error("Failed to delete post likes:", error),
  );

  // Remove the post's comments too; a failure here must not break the delete
  await deleteCommentsOfPost(postId).catch((error) =>
    console.error("Failed to delete post comments:", error),
  );

  // The post is already gone, so a failed image cleanup must not break the request
  if (post.imageId) {
    try {
      await storage.deleteFile({
        bucketId: imagesBucketId,
        fileId: post.imageId,
      });
    } catch (error) {
      console.error("Failed to delete post image:", error);
    }
  }

  refreshPage();
}
