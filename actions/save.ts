"use server";

import { revalidatePath } from "next/cache";
import { postExists } from "@/lib/data-service/posts";
import { toActionError } from "@/lib/errors";
import { isValidId } from "@/lib/validation";
import * as saveService from "@/lib/data-service/saves";
import type { ActionResult } from "@/lib/types";

/** Sets the final state (saved or not), so repeated calls are harmless */
export async function setSaved(
  postId: string,
  saved: boolean,
): Promise<ActionResult> {
  if (!isValidId(postId)) return { success: false, error: "Invalid post." };

  try {
    if (saved) {
      const isPostExists = await postExists(postId);

      if (!isPostExists)
        return { success: false, error: "This post no longer exists." };

      await saveService.addSave(postId);
    } else {
      await saveService.removeSave(postId);
    }

    revalidatePath("/", "layout");

    return { success: true };
  } catch (error) {
    return toActionError(error, "Couldn't update your saved posts.");
  }
}
