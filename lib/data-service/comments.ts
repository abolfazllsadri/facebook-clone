import { auth } from "@/auth";
import { Query } from "node-appwrite";
import { tablesDB } from "@/lib/appwrite/server";
import { getAuthors } from "@/lib/data-service/users";
import type { PostComment } from "@/lib/types";

const databaseId = process.env.APPWRITE_DATABASE_ID!;
const commentsTableId = process.env.APPWRITE_COMMENTS_TABLE_ID!;
const tableId = process.env.APPWRITE_COMMENTS_TABLE_ID!;

export function isValidId(id: unknown): id is string {
  return typeof id === "string" && id.length > 0 && id.length <= 36;
}

export type Failure = { success: false; error: string };

type GetCommentsResult = { success: true; comments: PostComment[] } | Failure;

export async function getComments(postId: string): Promise<GetCommentsResult> {
  const session = await auth();
  if (!session?.user) return { success: false, error: "You must be logged in" };

  if (!isValidId(postId)) return { success: false, error: "Invalid request." };

  try {
    const queries = [
      Query.equal("postId", postId),
      Query.orderDesc("$createdAt"),
    ];

    const response = await tablesDB.listRows({
      databaseId,
      queries,
      tableId: commentsTableId,
    });

    const authors = await getAuthors(response.rows.map((row) => row.userId));

    return {
      success: true,
      comments: response.rows.map((row) => ({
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

// Comment count per post
export async function getCommentCounts(postIds: string[]) {
  const counts = new Map<string, number>();

  await Promise.all(
    postIds.map(async (postId) => {
      try {
        const { total } = await tablesDB.listRows({
          databaseId,
          tableId,
          queries: [Query.equal("postId", postId), Query.limit(1)],
        });

        counts.set(postId, total);
      } catch (error) {
        console.error("Failed to count comments:", error);
        counts.set(postId, 0);
      }
    }),
  );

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
