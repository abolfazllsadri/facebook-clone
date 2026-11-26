import "server-only";
import { type Models, ID, Query } from "node-appwrite";
import { tablesDB } from "@/lib/appwrite/client";
import { DATABASE_ID, POSTS_TABLE_ID } from "@/lib/appwrite/config";
import { notFoundToNull } from "@/lib/appwrite/errors";
import { getCommentCounts } from "@/lib/data-service/comments";
import { deleteImage, uploadImage } from "@/lib/data-service/images";
import { getLikeInfo } from "@/lib/data-service/likes";
import { getAuthors } from "@/lib/data-service/users";
import { getSavedIds, getSavedPostIds } from "@/lib/data-service/saves";
import { ForbiddenError, NotFoundError, ValidationError } from "@/lib/errors";
import { requireUser } from "@/lib/session";
import {
  MIN_SEARCH_LENGTH,
  validateEditedContent,
  validatePostInput,
} from "@/lib/validation";
import type { Post, PostRecord, SearchPost } from "@/lib/types";

const base = { databaseId: DATABASE_ID, tableId: POSTS_TABLE_ID };
const POSTS_LIMIT = 25;
const SEARCH_LIMIT = 10;
const FULLTEXT_MIN_LENGTH = 3;

export async function postExists(postId: string) {
  await requireUser();

  const row = await tablesDB
    .getRow({ ...base, rowId: postId })
    .catch(notFoundToNull);

  return row !== null;
}

/** Turns post rows into full posts (author, likes, comments, saved state) */
async function toPosts(
  rows: Models.DefaultRow[],
  userId: string,
): Promise<Post[]> {
  const postIds = rows.map((post) => post.$id);

  const [authors, likeInfo, commentCounts, savedIds] = await Promise.all([
    getAuthors(rows.map((post) => post.userId)),
    getLikeInfo(postIds, userId),
    getCommentCounts(postIds),
    getSavedIds(postIds, userId),
  ]);

  return rows.map((post) => ({
    id: post.$id,
    userId: post.userId,
    content: post.content,
    imageId: post.imageId,
    createdAt: post.$createdAt,
    author: authors.get(post.userId) ?? null,
    likeCount: likeInfo.get(post.$id)?.likeCount ?? 0,
    likedByMe: likeInfo.get(post.$id)?.likedByMe ?? false,
    commentCount: commentCounts.get(post.$id) ?? 0,
    savedByMe: savedIds.has(post.$id),
    edited:
      new Date(post.$updatedAt).getTime() -
        new Date(post.$createdAt).getTime() >
      1000,
  }));
}

/** Get newest posts first. with userId only that user's posts (profile page), ``savedOnly`` means only the posts the current user saved */
export async function getPosts(options?: {
  userId?: string;
  savedOnly?: boolean;
}): Promise<Post[]> {
  const user = await requireUser();

  const queries = [Query.orderDesc("$createdAt"), Query.limit(POSTS_LIMIT)];

  if (options?.userId) queries.push(Query.equal("userId", options.userId));

  if (options?.savedOnly) {
    const savedPostIds = await getSavedPostIds();

    if (savedPostIds.length === 0) return [];

    queries.push(Query.equal("$id", savedPostIds));
  }

  const { rows } = await tablesDB.listRows({ ...base, queries });

  return toPosts(rows, user.id ?? "");
}

export async function createPost(input: {
  content: string;
  image: File | null;
}): Promise<PostRecord> {
  const user = await requireUser();

  const content = input.content.trim();
  const error = validatePostInput(content, input.image);

  if (error) throw new ValidationError(error);

  const imageId = input.image ? await uploadImage(input.image) : null;

  try {
    const row = await tablesDB.createRow({
      ...base,
      rowId: ID.unique(),
      data: { userId: user.id, content, imageId },
    });

    return {
      id: row.$id,
      userId: row.userId,
      content: row.content,
      imageId: row.imageId,
      createdAt: row.$createdAt,
    };
  } catch (error) {
    // Remove the uploaded image if the post itself was not saved
    if (imageId) await deleteImage(imageId).catch(() => {});

    throw error;
  }
}

export async function updatePost(postId: string, rawContent: string) {
  const user = await requireUser();

  const post = await tablesDB
    .getRow({ ...base, rowId: postId })
    .catch(notFoundToNull);

  if (!post) throw new NotFoundError("This post no longer exists.");

  // Only the author can edit their own post
  if (post.userId !== user.id)
    throw new ForbiddenError("You can only edit your own posts.");

  const content = rawContent.trim();
  const problem = validateEditedContent(content, Boolean(post.imageId));

  if (problem) throw new ValidationError(problem);

  // Nothing changed: skip the write so "Edited" does not appear for no reason
  if (content === post.content) return;

  await tablesDB.updateRow({ ...base, rowId: postId, data: { content } });
}

export async function deletePost(postId: string): Promise<void> {
  const user = await requireUser();

  const post = await tablesDB
    .getRow({ ...base, rowId: postId })
    .catch(notFoundToNull);

  // Check if already deleted.
  if (!post) return;

  // Only the author can delete their own post
  if (post.userId !== user.id)
    throw new ForbiddenError("You can only delete your own posts.");

  await tablesDB.deleteRow({ ...base, rowId: postId });

  // The post is already gone, so a failed image cleanup must not break the request
  if (post.imageId)
    await deleteImage(post.imageId).catch((error) =>
      console.error("Failed to delete post image:", error),
    );
}

export async function searchPosts(query: string): Promise<SearchPost[]> {
  await requireUser();

  const text = query.trim();

  if (text.length < MIN_SEARCH_LENGTH) return [];

  const { rows } = await tablesDB.listRows({
    ...base,
    queries: [
      text.length >= FULLTEXT_MIN_LENGTH
        ? Query.search("content", text)
        : Query.contains("content", text),
      Query.limit(SEARCH_LIMIT),
    ],
  });

  const authors = await getAuthors(rows.map((post) => post.userId));

  return rows.map((post) => ({
    id: post.$id,
    content: post.content,
    imageId: post.imageId ?? null,
    createdAt: post.$createdAt,
    user: authors.get(post.userId) ?? null,
  }));
}

/** Post count and the time of the newest post, from one tiny query */
export async function getProfileStats(userId: string) {
  await requireUser();

  const { total, rows } = await tablesDB.listRows({
    ...base,
    queries: [
      Query.equal("userId", userId),
      Query.orderDesc("$createdAt"),
      Query.limit(1),
    ],
  });

  return { postCount: total, lastPostAt: rows[0]?.$createdAt ?? null };
}
