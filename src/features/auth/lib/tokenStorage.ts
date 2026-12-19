import type { AuthTokens } from "../types/auth.types";

const ACCESS_KEY = "dorm_access_token";
const REFRESH_KEY = "dorm_refresh_token";
/** Lightweight cookie so Next.js middleware can gate routes without reading localStorage. */
const ROLE_COOKIE = "dorm_auth_role";
const SESSION_COOKIE = "dorm_auth_session";

function canUseDom(): boolean {
  return typeof window !== "undefined";
}

export function getAccessToken(): string | null {
  if (!canUseDom()) return null;
  return localStorage.getItem(ACCESS_KEY);
}

export function getRefreshToken(): string | null {
  if (!canUseDom()) return null;
  return localStorage.getItem(REFRESH_KEY);
}

export function setTokens(tokens: AuthTokens): void {
  if (!canUseDom()) return;
  localStorage.setItem(ACCESS_KEY, tokens.access);
  localStorage.setItem(REFRESH_KEY, tokens.refresh);
  // Session marker for middleware (not the JWT itself).
  document.cookie = `${SESSION_COOKIE}=1; path=/; SameSite=Lax; max-age=${60 * 60 * 24 * 7}`;
}

export function setRoleCookie(role: "student" | "admin"): void {
  if (!canUseDom()) return;
  document.cookie = `${ROLE_COOKIE}=${role}; path=/; SameSite=Lax; max-age=${60 * 60 * 24 * 7}`;
}

export function clearTokens(): void {
  if (!canUseDom()) return;
  localStorage.removeItem(ACCESS_KEY);
  localStorage.removeItem(REFRESH_KEY);
  document.cookie = `${SESSION_COOKIE}=; path=/; max-age=0`;
  document.cookie = `${ROLE_COOKIE}=; path=/; max-age=0`;
}

export function hasSessionMarker(): boolean {
  if (!canUseDom()) return false;
  return document.cookie.split("; ").some((c) => c.startsWith(`${SESSION_COOKIE}=`));
}
