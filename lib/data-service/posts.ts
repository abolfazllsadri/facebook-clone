import { Query } from "node-appwrite";
import { getAuthors } from "@/lib/data-service/users";
import type { Post } from "@/lib/types";
import { tablesDB } from "@/lib/appwrite/server";
import { auth } from "@/auth";
import { getLikeInfo } from "@/lib/data-service/likes";
import { getCommentCounts } from "@/lib/data-service/comments";

type GetPostsResult = {
  success: boolean;
  error?: string;
  posts: Post[];
};

const POSTS_LIMIT = 25;

export async function getPosts(options?: {
  userId?: string;
}): Promise<GetPostsResult> {
  const failed = (error: string) => ({ success: false, error, posts: [] });

  try {
    const session = await auth();

    if (!session?.user)
      return { success: false, posts: [], error: "You must logged in" };

    const userId = options?.userId;

    if (
      userId !== undefined &&
      (typeof userId !== "string" || userId.length === 0 || userId.length > 64)
    )
      return failed("Invalid user");

    const queries = [Query.orderDesc("$createdAt"), Query.limit(POSTS_LIMIT)];

    // Only one user's posts (used by the profile page)
    if (userId) queries.push(Query.equal("userId", userId));

    const { rows } = await tablesDB.listRows({
      databaseId: process.env.APPWRITE_DATABASE_ID!,
      tableId: process.env.APPWRITE_POSTS_TABLE_ID!,
      queries,
    });

    const postIds = rows.map((post) => post.$id);

    const [authors, likeInfo, commentCounts] = await Promise.all([
      getAuthors(rows.map((post) => post.userId)),
      getLikeInfo(postIds, session.user.id),
      getCommentCounts(postIds),
    ]);

    return {
      success: true,
      posts: rows.map((post) => ({
        id: post.$id,
        userId: post.userId,
        content: post.content,
        imageId: post.imageId,
        createdAt: post.$createdAt,
        author: authors.get(post.userId) ?? null,
        likeCount: likeInfo.get(post.$id)?.likeCount ?? 0,
        likedByMe: likeInfo.get(post.$id)?.likedByMe ?? false,
        commentCount: commentCounts.get(post.$id) ?? 0,
      })),
    };
  } catch (error) {
    console.error(error);

    return failed("Failed to fetch posts");
  }
}

/** Number of posts by one user, read from the "total" of a tiny query */
export async function getPostCount(userId: string) {
  const { total } = await tablesDB.listRows({
    databaseId: process.env.APPWRITE_DATABASE_ID!,
    tableId: process.env.APPWRITE_POSTS_TABLE_ID!,
    queries: [Query.equal("userId", userId), Query.limit(1)],
  });

  return total;
}

/** Post count and the time of the newest post, from one tiny query */
export async function getProfileStats(userId: string) {
  const { total, rows } = await tablesDB.listRows({
    databaseId: process.env.APPWRITE_DATABASE_ID!,
    tableId: process.env.APPWRITE_POSTS_TABLE_ID!,
    queries: [
      Query.equal("userId", userId),
      Query.orderDesc("$createdAt"),
      Query.limit(1),
    ],
  });

  return { postCount: total, lastPostAt: rows[0]?.$createdAt ?? null };
}
