import "server-only";
import { createHash } from "node:crypto";
import { Query } from "node-appwrite";
import { tablesDB } from "@/lib/appwrite/client";
import { DATABASE_ID, LIKES_TABLE_ID } from "@/lib/appwrite/config";
import { isConflict, isNotFound } from "@/lib/appwrite/errors";
import { requireUser } from "@/lib/session";

const base = { databaseId: DATABASE_ID, tableId: LIKES_TABLE_ID };

/** The same post + user always gives the same row id */
function likeRowId(postId: string, userId: string) {
  return createHash("sha256")
    .update(`${postId}:${userId}`)
    .digest("hex")
    .slice(0, 36);
}

export type LikeInfo = { likeCount: number; likedByMe: boolean };

/** Helper for posts.ts (no auth check of its own).
like count and "liked by me" for many posts with a single query */
export async function getLikeInfo(postIds: string[], userId?: string) {
  const info = new Map<string, LikeInfo>();

  for (const id of postIds) info.set(id, { likeCount: 0, likedByMe: false });

  if (postIds.length === 0) return info;

  const { rows } = await tablesDB.listRows({
    ...base,
    queries: [Query.equal("postId", postIds), Query.limit(5000)],
  });

  for (const row of rows) {
    const entry = info.get(row.postId);
    if (!entry) continue;

    entry.likeCount += 1;
    if (row.userId === userId) entry.likedByMe = true;
  }

  return info;
}

export async function addLike(postId: string) {
  const user = await requireUser();

  await tablesDB
    .createRow({
      ...base,
      rowId: likeRowId(postId, user.id ?? ""),
      data: { postId, userId: user.id },
    })
    .catch((error) => {
      if (!isConflict(error)) throw error;
    });
}

export async function removeLike(postId: string) {
  const user = await requireUser();

  await tablesDB
    .deleteRow({ ...base, rowId: likeRowId(postId, user.id ?? "") })
    .catch((error) => {
      if (!isNotFound(error)) throw error;
    });
}

/** Used when a post is deleted, so no orphan likes stay in the table */
export async function deleteLikesOfPost(postId: string) {
  await requireUser();

  const { rows } = await tablesDB.listRows({
    ...base,
    queries: [Query.equal("postId", postId), Query.limit(5000)],
  });

  await Promise.allSettled(
    rows.map((row) => tablesDB.deleteRow({ ...base, rowId: row.$id })),
  );
}
