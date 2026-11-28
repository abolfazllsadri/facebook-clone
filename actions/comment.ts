"use server";

import { revalidatePath } from "next/cache";
import * as commentService from "@/lib/data-service/comments";
import { postExists } from "@/lib/data-service/posts";
import { toActionError } from "@/lib/errors";
import { isValidId } from "@/lib/validation";
import type { ActionResult, PostComment } from "@/lib/types";

type GetCommentsResult = ActionResult<{ comments: PostComment[] }>;

/** Thin wrapper: a client component cannot call the data-service directly */
export async function getComments(postId: string): Promise<GetCommentsResult> {
  if (!isValidId(postId)) return { success: false, error: "Invalid post." };

  try {
    return {
      success: true,
      comments: await commentService.getComments(postId),
    };
  } catch (error) {
    return toActionError(error, "Couldn't load comments.");
  }
}

type CreateCommentResult = ActionResult<{ comment: PostComment }>;

export async function createComment(
  postId: string,
  content: string,
): Promise<CreateCommentResult> {
  if (!isValidId(postId)) return { success: false, error: "Invalid post." };

  try {
    const isPostExists = await postExists(postId);

    if (!isPostExists)
      return { success: false, error: "This post no longer exists." };

    const comment = await commentService.createComment(
      postId,
      typeof content === "string" ? content : "",
    );

    // Updates the comment count shown on the post
    revalidatePath("/", "layout");

    return { success: true, comment };
  } catch (error) {
    return toActionError(error, "Couldn't post your comment.");
  }
}

export async function deleteComment(commentId: string): Promise<ActionResult> {
  if (!isValidId(commentId))
    return { success: false, error: "Invalid comment." };

  try {
    await commentService.deleteComment(commentId);

    revalidatePath("/", "layout");

    return { success: true };
  } catch (error) {
    return toActionError(error, "Couldn't delete the comment.");
  }
}
