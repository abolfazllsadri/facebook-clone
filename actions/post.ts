"use server";

import { revalidatePath } from "next/cache";
import { toActionError } from "@/lib/errors";
import { isValidId } from "@/lib/validation";
import * as commentService from "@/lib/data-service/comments";
import * as likeService from "@/lib/data-service/likes";
import * as postService from "@/lib/data-service/posts";
import * as saveService from "@/lib/data-service/saves";
import type { ActionResult, PostRecord } from "@/lib/types";

type CreatePostResult = ActionResult<{ post: PostRecord }>;

export async function createPost(
  formData: FormData,
): Promise<CreatePostResult> {
  try {
    const image = formData.get("image");

    const post = await postService.createPost({
      content: formData.get("content")?.toString() ?? "",
      image: image instanceof File && image.size > 0 ? image : null,
    });

    revalidatePath("/", "layout");

    return { success: true, post };
  } catch (error) {
    return toActionError(error, "Could not create the post. Please try again.");
  }
}

export async function updatePost(
  postId: string,
  content: string,
): Promise<ActionResult> {
  if (!isValidId(postId)) return { success: false, error: "Invalid post." };

  try {
    await postService.updatePost(
      postId,
      typeof content === "string" ? content : "",
    );

    revalidatePath("/", "layout");

    return { success: true };
  } catch (error) {
    return toActionError(error, "Couldn't save your changes.");
  }
}

export async function deletePost(postId: string): Promise<ActionResult> {
  if (!isValidId(postId)) return { success: false, error: "Invalid post." };

  try {
    await postService.deletePost(postId);

    // The post is gone, so a failed cleanup must not turn this into an error
    const cleanups = await Promise.allSettled([
      likeService.deleteLikesOfPost(postId),
      commentService.deleteCommentsOfPost(postId),
      saveService.deleteSavesOfPost(postId),
    ]);

    for (const cleanup of cleanups)
      if (cleanup.status === "rejected")
        console.error("Post cleanup failed:", cleanup.reason);

    revalidatePath("/", "layout");

    return { success: true };
  } catch (error) {
    return toActionError(error, "Couldn't delete the post. Please try again.");
  }
}
