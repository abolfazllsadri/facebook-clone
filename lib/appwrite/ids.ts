import "server-only";
import { createHash } from "node:crypto";

/** The same pair always gives the same row id (max 36 chars),
so a user can never like or save the same post twice. */
export function pairRowId(postId: string, userId: string) {
  return createHash("sha256")
    .update(`${postId}:${userId}`)
    .digest("hex")
    .slice(0, 36);
}
