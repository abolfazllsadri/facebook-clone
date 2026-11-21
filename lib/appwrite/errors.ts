import { AppwriteException } from "node-appwrite";

export const isNotFound = (error: unknown) =>
  error instanceof AppwriteException && error.code === 404;

export const isConflict = (error: unknown) =>
  error instanceof AppwriteException && error.code === 409;

/** Use as: getRow(...).catch(notFoundToNull) */
export function notFoundToNull(error: unknown): null {
  if (isNotFound(error)) return null;

  throw error;
}
