import { Query } from "node-appwrite";
import { tablesDB } from "@/lib/appwrite/server";

const databaseId = process.env.APPWRITE_DATABASE_ID!;
const tableId = process.env.APPWRITE_COMMENTS_TABLE_ID!;

// Comment count per post
export async function getCommentCounts(postIds: string[]) {
  const counts = new Map<string, number>();

  for (const id of postIds) counts.set(id, 0);

  if (postIds.length === 0) return counts;

  try {
    const { rows } = await tablesDB.listRows({
      databaseId,
      tableId,
      queries: [Query.equal("postId", postIds), Query.limit(5000)],
    });

    for (const row of rows)
      counts.set(row.postId, (counts.get(row.postId) ?? 0) + 1);
  } catch (error) {
    console.error("Failed to count comments:", error);
  }

  return counts;
}

// Used when a post is deleted
export async function deleteCommentsOfPost(postId: string) {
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
