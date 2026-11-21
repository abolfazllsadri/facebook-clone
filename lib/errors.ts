/** Errors whose message is safe to show to the user.
Any other error is logged and replaced by a generic message. */
export class AppError extends Error {}

export class UnauthorizedError extends AppError {
  constructor() {
    super("Please sign in again.");
  }
}

export class ForbiddenError extends AppError {}
export class NotFoundError extends AppError {}
export class ValidationError extends AppError {}

/** Used by server actions to turn a thrown error into a result */
export function toActionError(
  error: unknown,
  fallback: string,
): { success: false; error: string } {
  if (error instanceof AppError)
    return { success: false, error: error.message };

  console.error(fallback, error);

  return { success: false, error: fallback };
}
