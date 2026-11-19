"use server";

import { auth } from "@/auth";
import { AppwriteException, ID, Query } from "node-appwrite";
import { tablesDB } from "@/lib/appwrite/server";
import { validateComment } from "@/lib/validation";
import { revalidatePath } from "next/cache";
import { getAuthors } from "@/lib/data-service/users";
import type { ActionResult, PostComment } from "@/lib/types";

const databaseId = process.env.APPWRITE_DATABASE_ID!;
const commentsTableId = process.env.APPWRITE_COMMENTS_TABLE_ID!;
const postsTableId = process.env.APPWRITE_POSTS_TABLE_ID!;

function isValidId(id: unknown): id is string {
  return typeof id === "string" && id.length > 0 && id.length <= 36;
}

type GetCommentsResult = ActionResult<{ comments: PostComment[] }>;

const COMMENTS_LIMIT = 50;

export async function getComments(postId: string): Promise<GetCommentsResult> {
  const session = await auth();
  if (!session?.user) return { success: false, error: "You must be logged in" };

  if (!isValidId(postId)) return { success: false, error: "Invalid post." };

  try {
    const { rows } = await tablesDB.listRows({
      databaseId,
      tableId: commentsTableId,
      queries: [
        Query.equal("postId", postId),
        Query.orderDesc("$createdAt"),
        Query.limit(COMMENTS_LIMIT),
      ],
    });

    const authors = await getAuthors(rows.map((row) => row.userId));

    return {
      success: true,
      comments: rows.map((row) => ({
        id: row.$id,
        postId: row.postId,
        userId: row.userId,
        content: row.content,
        createdAt: row.$createdAt,
        author: authors.get(row.userId) ?? null,
      })),
    };
  } catch (error) {
    console.error("Failed to load comments:", error);
    return { success: false, error: "Couldn't load comments." };
  }
}

type CreateCommentResult = ActionResult<{ comment: PostComment }>;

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

  const { id: userId, name, image } = session.user;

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
      data: { postId, userId, content },
    });

    revalidatePath("/", "layout");

    return {
      success: true,
      comment: {
        id: row.$id,
        postId,
        userId,
        content,
        createdAt: row.$createdAt,
        author: {
          id: userId,
          name: name ?? null,
          image: image ?? null,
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

export async function deleteComment(commentId: string): Promise<ActionResult> {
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

    revalidatePath("/", "layout");

    return { success: true };
  } catch (error) {
    // Already deleted: the end state is what the user wanted
    if (error instanceof AppwriteException && error.code === 404)
      return { success: true };

    console.error("Failed to delete comment:", error);
    return { success: false, error: "Couldn't delete the comment." };
  }
}
