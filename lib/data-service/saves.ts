import "server-only";
import { Query } from "node-appwrite";
import { tablesDB } from "@/lib/appwrite/client";
import { DATABASE_ID, SAVES_TABLE_ID } from "@/lib/appwrite/config";
import { isConflict, isNotFound } from "@/lib/appwrite/errors";
import { pairRowId } from "@/lib/appwrite/ids";
import { requireUser } from "@/lib/session";

const base = { databaseId: DATABASE_ID, tableId: SAVES_TABLE_ID };
const SAVED_LIMIT = 100; // Appwrite allows at most 100 values in one Query.equal

/** Helper for posts.ts (no auth check of its own).
which of these posts did this user save? One query */
export async function getSavedIds(postIds: string[], userId: string) {
  const saved = new Set<string>();

  if (postIds.length === 0) return saved;

  try {
    const { rows } = await tablesDB.listRows({
      ...base,
      queries: [
        Query.equal("postId", postIds),
        Query.equal("userId", userId),
        Query.limit(postIds.length),
      ],
    });

    for (const row of rows) saved.add(row.postId);
  } catch (error) {
    console.error("Failed to load saved state:", error);
  }

  return saved;
}

/** Get ids of the posts the current user saved, newest save first. */
export async function getSavedPostIds() {
  const user = await requireUser();

  const { rows } = await tablesDB.listRows({
    ...base,
    queries: [
      Query.equal("userId", user.id ?? ""),
      Query.orderDesc("$createdAt"),
      Query.limit(SAVED_LIMIT),
    ],
  });

  return rows.map((row) => row.postId as string);
}

export async function addSave(postId: string) {
  const user = await requireUser();
  const rowId = pairRowId(postId, user.id ?? "");

  await tablesDB
    .createRow({
      ...base,
      rowId,
      data: { postId, userId: user.id },
    })
    .catch((error) => {
      if (!isConflict(error)) throw error;
    });
}

export async function removeSave(postId: string) {
  const user = await requireUser();
  const rowId = pairRowId(postId, user.id ?? "");

  await tablesDB.deleteRow({ ...base, rowId }).catch((error) => {
    if (!isNotFound(error)) throw error;
  });
}

/** Used when a post is deleted */
export async function deleteSavesOfPost(postId: string) {
  await requireUser();

  const { rows } = await tablesDB.listRows({
    ...base,
    queries: [Query.equal("postId", postId), Query.limit(5000)],
  });

  await Promise.allSettled(
    rows.map((row) => tablesDB.deleteRow({ ...base, rowId: row.$id })),
  );
}
