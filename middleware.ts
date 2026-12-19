

import { NextRequest, NextResponse } from "next/server";

const ACCESS_COOKIE = "roomio_access_token";
const ROLE_COOKIE = "roomio_role";

const AUTH_PATHS = [
  "/login",
  "/change-password",
  "/complete-profile",
];

function isAdminPath(path: string) {
  return path === "/admin" || path.startsWith("/admin/");
}

function isStudentPath(path: string) {
  const prefixes = [
 main
    "/dashboard",
    "/profile",
    "/rooms",
    "/current-room",
    "/chat",
    "/reviews",
    "/requests",
  ];


  return prefixes.some(
    (p) => path === p || path.startsWith(`${p}/`)
  );
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const access = request.cookies.get(ACCESS_COOKIE)?.value;
  const role = request.cookies.get(ROLE_COOKIE)?.value;

  const authenticated = Boolean(access);

  const isAuthPage = AUTH_PATHS.some(
    (p) => pathname === p || pathname.startsWith(`${p}/`)
  );

  if (!authenticated && !isAuthPage) {
    const url = new URL("/login", request.url);
    url.searchParams.set("next", pathname);

    return NextResponse.redirect(url);
  }

  if (!authenticated) {
    return NextResponse.next();
  }

  if (pathname === "/login") {
    const destination =
      role === "ORGANIZATION_ADMIN"
        ? "/admin/dashboard"
        : "/dashboard";

    return NextResponse.redirect(
      new URL(destination, request.url)
    );
  }

  if (isAdminPath(pathname) && role !== "ORGANIZATION_ADMIN") {
    return NextResponse.redirect(
      new URL("/dashboard", request.url)
    );
  }

  if (isStudentPath(pathname) && role !== "STUDENT") {
    return NextResponse.redirect(
      new URL("/admin/dashboard", request.url)
    );

  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",

  ],
};
