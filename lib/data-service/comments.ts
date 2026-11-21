import "server-only";
import { ID, Query } from "node-appwrite";
import { tablesDB } from "@/lib/appwrite/client";
import { COMMENTS_TABLE_ID, DATABASE_ID } from "@/lib/appwrite/config";
import { notFoundToNull } from "@/lib/appwrite/errors";
import { getAuthors } from "@/lib/data-service/users";
import { ForbiddenError, ValidationError } from "@/lib/errors";
import { requireUser } from "@/lib/session";
import { validateComment } from "@/lib/validation";
import type { PostComment } from "@/lib/types";

const base = { databaseId: DATABASE_ID, tableId: COMMENTS_TABLE_ID };
const COMMENTS_LIMIT = 50;

/** Helper for posts.ts (no auth check of its own): comment count per post, one query */
export async function getCommentCounts(postIds: string[]) {
  const counts = new Map<string, number>();

  for (const id of postIds) counts.set(id, 0);

  if (postIds.length === 0) return counts;

  try {
    const { rows } = await tablesDB.listRows({
      ...base,
      queries: [Query.equal("postId", postIds), Query.limit(5000)],
    });

    for (const row of rows)
      counts.set(row.postId, (counts.get(row.postId) ?? 0) + 1);
  } catch (error) {
    console.error("Failed to count comments:", error);
  }

  return counts;
}

/** The latest comments of one post, newest first */
export async function getComments(postId: string): Promise<PostComment[]> {
  await requireUser();

  const { rows } = await tablesDB.listRows({
    ...base,
    queries: [
      Query.equal("postId", postId),
      Query.orderDesc("$createdAt"),
      Query.limit(COMMENTS_LIMIT),
    ],
  });

  const authors = await getAuthors(rows.map((row) => row.userId));

  return rows.map((row) => ({
    id: row.$id,
    postId: row.postId,
    userId: row.userId,
    content: row.content,
    createdAt: row.$createdAt,
    author: authors.get(row.userId) ?? null,
  }));
}

export async function createComment(
  postId: string,
  rawContent: string,
): Promise<PostComment> {
  const user = await requireUser();

  const content = rawContent.trim();
  const error = validateComment(content);

  if (error) throw new ValidationError(error);

  const row = await tablesDB.createRow({
    ...base,
    rowId: ID.unique(),
    data: { postId, userId: user.id, content },
  });

  return {
    id: row.$id,
    postId,
    userId: user.id ?? "",
    content,
    createdAt: row.$createdAt,
    author: {
      id: user.id ?? "",
      name: user.name ?? null,
      image: user.image ?? null,
    },
  };
}

export async function deleteComment(commentId: string): Promise<void> {
  const user = await requireUser();

  const row = await tablesDB
    .getRow({ ...base, rowId: commentId })
    .catch(notFoundToNull);

  // Check if already deleted.
  if (!row) return;

  // Only the author can delete their own comment
  if (row.userId !== user.id)
    throw new ForbiddenError("You can only delete your own comments.");

  await tablesDB.deleteRow({ ...base, rowId: commentId });
}

/** Used when a post is deleted, so no orphan comments stay in the table */
export async function deleteCommentsOfPost(postId: string) {
  await requireUser();

  const { rows } = await tablesDB.listRows({
    ...base,
    queries: [Query.equal("postId", postId), Query.limit(5000)],
  });

  await Promise.allSettled(
    rows.map((row) => tablesDB.deleteRow({ ...base, rowId: row.$id })),
  );
}
