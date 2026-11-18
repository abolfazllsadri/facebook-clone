"use server";

import { auth } from "@/auth";
import { revalidatePath } from "next/cache";
import { AppwriteException } from "node-appwrite";
import { tablesDB } from "@/lib/appwrite/server";
import { likeRowId } from "@/lib/data-service/likes";

const databaseId = process.env.APPWRITE_DATABASE_ID!;
const likesTableId = process.env.APPWRITE_LIKES_TABLE_ID!;

type SetLikeResult = { success: true } | { success: false; error: string };

/** Sets the final state (liked or not) */
export async function setLike(
  postId: string,
  liked: boolean,
): Promise<SetLikeResult> {
  const session = await auth();

  if (!session?.user) return { success: false, error: "Please sign in again." };

  if (!postId || typeof postId !== "string")
    return { success: false, error: "Invalid post." };

  const userId = session.user.id;
  const rowId = likeRowId(postId, userId);

  try {
    if (liked) {
      // Make sure the post exists before liking it
      await tablesDB.getRow({
        databaseId,
        tableId: process.env.APPWRITE_POSTS_TABLE_ID!,
        rowId: postId,
      });

      await tablesDB.createRow({
        databaseId,
        tableId: likesTableId,
        rowId,
        data: { postId, userId },
      });
    } else {
      await tablesDB.deleteRow({ databaseId, tableId: likesTableId, rowId });
    }

    revalidatePath("/", "layout");

    return { success: true };
  } catch (error) {
    // 409: already liked. 404 on unlike: already unliked.
    if (
      liked === false &&
      error instanceof AppwriteException &&
      error.code === 404
    )
      return { success: true };

    if (liked && error instanceof AppwriteException && error.code === 409)
      return { success: true };

    console.error("Failed to update like:", error);

    return { success: false, error: "Couldn't update your like." };
  }
}
