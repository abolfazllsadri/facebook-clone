"use server";

import { revalidatePath } from "next/cache";
import { toActionError } from "@/lib/errors";
import * as userService from "@/lib/data-service/users";
import type { ActionResult } from "@/lib/types";

export async function updateBio(bio: string): Promise<ActionResult> {
  try {
    await userService.updateBio(typeof bio === "string" ? bio : "");

    revalidatePath("/", "layout");

    return { success: true };
  } catch (error) {
    return toActionError(error, "Couldn't save your bio.");
  }
}
