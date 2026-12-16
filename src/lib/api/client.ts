import { ApiError } from "./errors";
import {
  clearTokens,
  getAccessToken,
  getRefreshToken,
  setTokens,
} from "@/src/features/auth/lib/tokenStorage";

const API_BASE_URL = "http://127.0.0.1:8000";

/** Paths that must not trigger silent refresh (avoid loops). */
const NO_REFRESH_PATHS = new Set([
  "/accounts/api/v1/login/",
  "/accounts/api/v1/refresh/",
]);

type RequestOptions = Omit<RequestInit, "body"> & {
  body?: unknown;
  /** Skip Authorization header (public endpoints). */
  skipAuth?: boolean;
  /** Skip automatic token refresh on 401. */
  skipRefresh?: boolean;
};

let refreshPromise: Promise<string | null> | null = null;

async function refreshAccessToken(): Promise<string | null> {
  const refresh = getRefreshToken();
  if (!refresh) {
    clearTokens();
    return null;
  }

  try {
    const response = await fetch(`${API_BASE_URL}/accounts/api/v1/refresh/`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ refresh }),
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok || !data?.success) {
      clearTokens();
      return null;
    }

    // Backend may return { tokens: { access, refresh } } or { access }
    const access: string | undefined =
      data.tokens?.access ?? data.access;
    const nextRefresh: string =
      data.tokens?.refresh ?? data.refresh ?? refresh;

    if (!access) {
      clearTokens();
      return null;
    }

    setTokens({ access, refresh: nextRefresh });
    return access;
  } catch {
    clearTokens();
    return null;
  }
}

/**
 * Shared API client for the whole app.
 * - Attaches Bearer access token
 * - On 401, tries a single refresh then retries once
 * - Parses backend { success, message, code, errors } envelope
 */
export async function apiClient<T>(
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  const {
    body,
    skipAuth = false,
    skipRefresh = false,
    headers: initHeaders,
    ...rest
  } = options;

  const headers = new Headers(initHeaders);
  headers.set("Accept", "application/json");

  if (body !== undefined && body !== null) {
    headers.set("Content-Type", "application/json");
  }

  if (!skipAuth) {
    const access = getAccessToken();
    if (access) {
      headers.set("Authorization", `Bearer ${access}`);
    }
  }
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...rest,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  // Silent refresh + single retry
  if (
    response.status === 401 &&
    !skipAuth &&
    !skipRefresh &&
    !NO_REFRESH_PATHS.has(path)
  ) {
    if (!refreshPromise) {
      refreshPromise = refreshAccessToken().finally(() => {
        refreshPromise = null;
      });
    }

    const newAccess = await refreshPromise;

    if (newAccess) {
      headers.set("Authorization", `Bearer ${newAccess}`);
      const retry = await fetch(`${API_BASE_URL}${path}`, {
        ...rest,
        headers,
        body: body !== undefined ? JSON.stringify(body) : undefined,
      });
      return parseResponse<T>(retry);
    }
  }

  return parseResponse<T>(response);
}

async function parseResponse<T>(response: Response): Promise<T> {
  if (response.status === 204) {
    return undefined as T;
  }

  let data: Record<string, unknown> = {};
  const text = await response.text();
  if (text) {
    try {
      data = JSON.parse(text) as Record<string, unknown>;
    } catch {
      throw new ApiError("پاسخ سرور قابل پردازش نیست.", response.status);
    }
  }

  if (!response.ok) {
    const message =
      (typeof data.message === "string" && data.message) ||
      (typeof data.detail === "string" && data.detail) ||
      "خطا در ارتباط با سرور";

    throw new ApiError(message, response.status, {
      code: typeof data.code === "string" ? data.code : undefined,
      errors:
        data.errors && typeof data.errors === "object"
          ? (data.errors as Record<string, unknown>)
          : undefined,
    });
  }

  return data as T;
}
