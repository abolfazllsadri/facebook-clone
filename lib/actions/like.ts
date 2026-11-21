"use server";

import { revalidatePath } from "next/cache";
import { postExists } from "@/lib/data-service/posts";
import * as likeService from "@/lib/data-service/likes";
import { toActionError } from "@/lib/errors";
import { isValidId } from "@/lib/validation";
import type { ActionResult } from "@/lib/types";

/** Sets the final state (liked or not) */
export async function setLike(
  postId: string,
  liked: boolean,
): Promise<ActionResult> {
  if (!isValidId(postId)) return { success: false, error: "Invalid post." };

  try {
    if (liked) {
      const isPostExists = await postExists(postId);

      if (!isPostExists)
        return { success: false, error: "This post no longer exists." };

      await likeService.addLike(postId);
    } else {
      await likeService.removeLike(postId);
    }

    revalidatePath("/", "layout");

    return { success: true };
  } catch (error) {
    return toActionError(error, "Couldn't update your like.");
  }
}
