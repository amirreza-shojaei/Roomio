export class ApiError extends Error {
  status: number;
  code?: string;
  errors?: Record<string, unknown>;

  constructor(
    message: string,
    status: number,
    options?: { code?: string; errors?: Record<string, unknown> },
  ) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = options?.code;
    this.errors = options?.errors;
  }
}

export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError;
}

/** Extract a user-facing Persian message from unknown errors. */
export function getErrorMessage(
  error: unknown,
  fallback = "خطایی رخ داد. لطفاً دوباره تلاش کنید.",
): string {
  if (isApiError(error)) {
    return error.message || fallback;
  }
  if (error instanceof Error && error.message) {
    return error.message;
  }
  return fallback;
}
