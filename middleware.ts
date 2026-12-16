import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Lightweight edge guard using session/role cookies set by the client after login.
 * Real JWT validation happens in AuthProvider + API client; this only blocks
 * obvious anonymous access and role mismatches for faster UX.
 *
 * Cookie names must match tokenStorage.ts:
 * - dorm_auth_session
 * - dorm_auth_role = "student" | "admin"
 */

const SESSION_COOKIE = "dorm_auth_session";
const ROLE_COOKIE = "dorm_auth_role";

const AUTH_PATHS = ["/login", "/change-password", "/complete-profile"];

function isAuthPath(pathname: string): boolean {
  return AUTH_PATHS.some(
    (p) => pathname === p || pathname.startsWith(`${p}/`),
  );
}

function isAdminPath(pathname: string): boolean {
  return pathname === "/admin" || pathname.startsWith("/admin/");
}

function isUserProtectedPath(pathname: string): boolean {
  if (isAuthPath(pathname) || isAdminPath(pathname)) return false;
  // Public marketing pages (if any) can be excluded here.
  const protectedPrefixes = [
    "/dashboard",
    "/profile",
    "/rooms",
    "/current-room",
    "/chat",
    "/reviews",
    "/requests",
  ];
  return protectedPrefixes.some(
    (p) => pathname === p || pathname.startsWith(`${p}/`),
  );
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasSession = request.cookies.get(SESSION_COOKIE)?.value === "1";
  const role = request.cookies.get(ROLE_COOKIE)?.value;

  // Authenticated users hitting login → home
  if (pathname === "/login" && hasSession) {
    const dest =
      role === "admin" ? "/admin/dashboard" : "/dashboard";
    return NextResponse.redirect(new URL(dest, request.url));
  }

  // Protected student area
  if (isUserProtectedPath(pathname) && !hasSession) {
    const url = new URL("/login", request.url);
    url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }

  // Admin area
  if (isAdminPath(pathname) && !hasSession) {
    const url = new URL("/login", request.url);
    url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }

  if (isAdminPath(pathname) && hasSession && role === "student") {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  if (isUserProtectedPath(pathname) && hasSession && role === "admin") {
    return NextResponse.redirect(new URL("/admin/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all pathnames except static assets and Next internals.
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
