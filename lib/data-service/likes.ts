import { createHash } from "node:crypto";
import { Query } from "node-appwrite";
import { tablesDB } from "@/lib/appwrite/server";

const databaseId = process.env.APPWRITE_DATABASE_ID!;
const tableId = process.env.APPWRITE_LIKES_TABLE_ID!;

/** The same post + user always gives the same row id */
export function likeRowId(postId: string, userId: string) {
  return createHash("sha256")
    .update(`${postId}:${userId}`)
    .digest("hex")
    .slice(0, 36);
}

export type LikeInfo = { likeCount: number; likedByMe: boolean };

/** Like count and "liked by me" for many posts with a single query */
export async function getLikeInfo(postIds: string[], userId?: string) {
  const info = new Map<string, LikeInfo>();

  for (const id of postIds) info.set(id, { likeCount: 0, likedByMe: false });

  if (postIds.length === 0) return info;

  const { rows } = await tablesDB.listRows({
    databaseId,
    tableId,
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

/** Used when a post is deleted, so no orphan likes stay in the table */
export async function deleteLikesOfPost(postId: string) {
  const { rows } = await tablesDB.listRows({
    databaseId,
    tableId,
    queries: [Query.equal("postId", postId), Query.limit(5000)],
  });

  await Promise.allSettled(
    rows.map((row) =>
      tablesDB.deleteRow({ databaseId, tableId, rowId: row.$id }),
    ),
  );
}
