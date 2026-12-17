
import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

import { API_BASE_URL } from "@/src/lib/api/constants";

const ACCESS_COOKIE = "roomio_access";
const REFRESH_COOKIE = "roomio_refresh";
const ROLE_COOKIE = "roomio_role";

const ACCESS_MAX_AGE = 60 * 15;
const REFRESH_MAX_AGE = 60 * 60 * 24 * 7;

const isProduction = process.env.NODE_ENV === "production";

type RouteContext = {
  params: Promise<{
    path: string[];
  }>;
};

type RefreshResult = {
  access?: string;
  refresh?: string;
};

function jsonResponse(
  message: string,
  status: number
) {
  return NextResponse.json(
    {
      success: false,
      message,
    },
    {
      status,
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}

function clearAuthCookies(response: NextResponse) {
  response.cookies.set(ACCESS_COOKIE, "", {
    httpOnly: true,
    secure: isProduction,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });

  response.cookies.set(REFRESH_COOKIE, "", {
    httpOnly: true,
    secure: isProduction,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });

  response.cookies.set(ROLE_COOKIE, "", {
    httpOnly: false,
    secure: isProduction,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}

function setAccessCookie(
  response: NextResponse,
  token: string
) {
  response.cookies.set(ACCESS_COOKIE, token, {
    httpOnly: true,
    secure: isProduction,
    sameSite: "lax",
    path: "/",
    maxAge: ACCESS_MAX_AGE,
  });
}

function setRefreshCookie(
  response: NextResponse,
  token: string
) {
  response.cookies.set(REFRESH_COOKIE, token, {
    httpOnly: true,
    secure: isProduction,
    sameSite: "lax",
    path: "/",
    maxAge: REFRESH_MAX_AGE,
  });
}

function getContentType(response: Response) {
  return (
    response.headers.get("content-type") ??
    "application/json"
  );
}

async function refreshAccessToken(
  refreshToken: string
): Promise<RefreshResult | null> {
  try {
    const response = await fetch(
      `${API_BASE_URL}/accounts/api/v1/refresh/`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          refresh: refreshToken,
        }),
        cache: "no-store",
      }
    );

    if (!response.ok) {
      return null;
    }

    const data: RefreshResult = await response.json();

    if (!data.access) {
      return null;
    }

    return data;
  } catch {
    return null;
  }
}

async function sendBackendRequest(
  request: NextRequest,
  endpoint: string,
  accessToken: string,
  body?: ArrayBuffer
): Promise<Response> {
  const headers = new Headers();

  headers.set(
    "Authorization",
    `Bearer ${accessToken}`
  );

  headers.set("Accept", "application/json");

  const contentType =
    request.headers.get("content-type");

  if (contentType) {
    headers.set("Content-Type", contentType);
  }

  return fetch(
    `${API_BASE_URL}/${endpoint}${request.nextUrl.search}`,
    {
      method: request.method,
      headers,
      body:
        request.method === "GET" ||
        request.method === "HEAD"
          ? undefined
          : body,
      cache: "no-store",
      redirect: "manual",
    }
  );
}

async function handler(
  request: NextRequest,
  context: RouteContext
) {
  try {
    // CSRF / Origin validation
    const origin = request.headers.get("origin");

    if (
      request.method !== "GET" &&
      request.method !== "HEAD" &&
      request.method !== "OPTIONS"
    ) {
      const expectedOrigin = request.nextUrl.origin;

      if (origin && origin !== expectedOrigin) {
        return jsonResponse(
          "درخواست غیرمجاز است.",
          403
        );
      }
    }

    // Read route params
    const { path } = await context.params;

    if (!path || path.length === 0) {
      return jsonResponse(
        "مسیر API معتبر نیست.",
        400
      );
    }

    const endpoint = path
      .map((segment) => encodeURIComponent(segment))
      .join("/");

    // Read authentication cookies
    const cookieStore = await cookies();

    let accessToken =
      cookieStore.get(ACCESS_COOKIE)?.value;

    const refreshToken =
      cookieStore.get(REFRESH_COOKIE)?.value;

    if (!accessToken) {
      const response = jsonResponse(
        "احراز هویت لازم است.",
        401
      );

      if (!refreshToken) {
        clearAuthCookies(response);
      }

      return response;
    }

    // Preserve request body for retry
    const body =
      request.method === "GET" ||
      request.method === "HEAD"
        ? undefined
        : await request.arrayBuffer();

    // First backend request
    let upstream = await sendBackendRequest(
      request,
      endpoint,
      accessToken,
      body
    );

    let refreshedAccess: string | null = null;
    let refreshedRefresh: string | null = null;

    // Refresh token when access token expires
    if (upstream.status === 401 && refreshToken) {
      const refreshed = await refreshAccessToken(
        refreshToken
      );

      if (!refreshed) {
        const response = jsonResponse(
          "نشست شما منقضی شده است. دوباره وارد شوید.",
          401
        );

        clearAuthCookies(response);

        return response;
      }

      refreshedAccess = refreshed.access!;
      refreshedRefresh = refreshed.refresh ?? null;

      accessToken = refreshedAccess;

      // Retry original request
      upstream = await sendBackendRequest(
        request,
        endpoint,
        accessToken,
        body
      );
    }

    // Read backend response
    const responseBody = await upstream.arrayBuffer();

    const response = new NextResponse(responseBody, {
      status: upstream.status,
      headers: {
        "Content-Type": getContentType(upstream),
        "Cache-Control": "no-store",
      },
    });

    // Save refreshed tokens
    if (refreshedAccess) {
      setAccessCookie(response, refreshedAccess);
    }

    if (refreshedRefresh) {
      setRefreshCookie(response, refreshedRefresh);
    }

    // If authentication still fails, clear cookies
    if (upstream.status === 401) {
      clearAuthCookies(response);
    }

    return response;
  } catch (error) {
    console.error(
      "[Backend Proxy Error]",
      error
    );

    return jsonResponse(
      "خطا در ارتباط با سرور.",
      500
    );
  }
}

export const GET = handler;
export const POST = handler;
export const PUT = handler;
export const PATCH = handler;
export const DELETE = handler;
