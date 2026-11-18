"use server";

import { auth } from "@/auth";
import { AppwriteException, ID } from "node-appwrite";
import { tablesDB } from "@/lib/appwrite/server";
import { validateComment } from "@/lib/validation";
import type { PostComment } from "@/lib/types";
import { isValidId, type Failure } from "@/lib/data-service/comments";

const databaseId = process.env.APPWRITE_DATABASE_ID!;
const commentsTableId = process.env.APPWRITE_COMMENTS_TABLE_ID!;
const postsTableId = process.env.APPWRITE_POSTS_TABLE_ID!;

type CreateCommentResult = { success: true; comment: PostComment } | Failure;

export async function createComment(
  postId: string,
  rawContent: string,
): Promise<CreateCommentResult> {
  const session = await auth();
  if (!session?.user) return { success: false, error: "Please sign in again." };

  if (!isValidId(postId)) return { success: false, error: "Invalid post." };

  const content = typeof rawContent === "string" ? rawContent.trim() : "";
  const validationError = validateComment(content);

  if (validationError) return { success: false, error: validationError };

  const user = session.user;

  try {
    await tablesDB.getRow({
      databaseId,
      tableId: postsTableId,
      rowId: postId,
    });

    const row = await tablesDB.createRow({
      databaseId,
      tableId: commentsTableId,
      rowId: ID.unique(),
      data: { postId, userId: user.id, content },
    });

    return {
      success: true,
      comment: {
        id: row.$id,
        postId,
        userId: user.id,
        content,
        createdAt: row.$createdAt,
        author: {
          id: user.id,
          name: user.name ?? null,
          image: user.image ?? null,
        },
      },
    };
  } catch (error) {
    if (error instanceof AppwriteException && error.code === 404)
      return { success: false, error: "This post no longer exists." };

    console.error("Failed to create comment:", error);

    return { success: false, error: "Couldn't post your comment." };
  }
}

type DeleteCommentResult = { success: true } | Failure;

export async function deleteComment(
  commentId: string,
): Promise<DeleteCommentResult> {
  const session = await auth();
  if (!session?.user) return { success: false, error: "Please sign in again." };

  if (!isValidId(commentId))
    return { success: false, error: "Invalid comment." };

  try {
    const row = await tablesDB.getRow({
      databaseId,
      tableId: commentsTableId,
      rowId: commentId,
    });

    // Only the author can delete their own comment
    if (row.userId !== session.user.id)
      return {
        success: false,
        error: "You can only delete your own comments.",
      };

    await tablesDB.deleteRow({
      databaseId,
      tableId: commentsTableId,
      rowId: commentId,
    });

    return { success: true };
  } catch (error) {
    // Already deleted: the end state is what the user wanted
    if (error instanceof AppwriteException && error.code === 404)
      return { success: true };

    console.error("Failed to delete comment:", error);
    return { success: false, error: "Couldn't delete the comment." };
  }
}
