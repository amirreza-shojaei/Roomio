
import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { API_BASE_URL, TOKEN_KEYS } from "@/src/lib/api/constants";

const ACCESS_MAX_AGE = 60 * 15;
const REFRESH_MAX_AGE = 60 * 60 * 24 * 7;

const isProduction = process.env.NODE_ENV === "production";

const PASSWORD_CHANGE_COOKIE = "roomio_must_change_password";

type RouteContext = {
  params: Promise<{
    path: string[];
  }>;
};

type RefreshResult = {
  access?: string;
  refresh?: string;
};

function jsonResponse(message: string, status: number) {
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
  response.cookies.set(TOKEN_KEYS.access, "", {
    httpOnly: true,
    secure: isProduction,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });

  response.cookies.set(TOKEN_KEYS.refresh, "", {
    httpOnly: true,
    secure: isProduction,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });

  response.cookies.set(TOKEN_KEYS.role, "", {
    httpOnly: false,
    secure: isProduction,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });

  response.cookies.set(PASSWORD_CHANGE_COOKIE, "", {
    httpOnly: true,
    secure: isProduction,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}

function setAuthCookies(
  response: NextResponse,
  access: string,
  refresh?: string | null
) {
  response.cookies.set(TOKEN_KEYS.access, access, {
    httpOnly: true,
    secure: isProduction,
    sameSite: "lax",
    path: "/",
    maxAge: ACCESS_MAX_AGE,
  });

  if (refresh) {
    response.cookies.set(TOKEN_KEYS.refresh, refresh, {
      httpOnly: true,
      secure: isProduction,
      sameSite: "lax",
      path: "/",
      maxAge: REFRESH_MAX_AGE,
    });
  }
}

// چند درخواست هم‌زمان باید از یک Refresh مشترک استفاده کنند.
const pendingRefreshes = new Map<string, Promise<RefreshResult | null>>();

// null یعنی توکن نامعتبر است؛ خطای شبکه/سرور throw می‌شود تا کاربر خارج نشود.
async function requestNewToken(
  refreshToken: string
): Promise<RefreshResult | null> {
  const response = await fetch(`${API_BASE_URL}/accounts/api/v1/refresh/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Connection: "close",
    },
    body: JSON.stringify({ refresh: refreshToken }),
    cache: "no-store",
  });

  if ([400, 401, 403].includes(response.status)) return null;
  if (!response.ok) throw new Error(`Refresh failed: ${response.status}`);

  const data: RefreshResult = await response.json();
  return data.access ? data : null;
}

function refreshAccessToken(refreshToken: string) {
  let pending = pendingRefreshes.get(refreshToken);

  if (!pending) {
    pending = requestNewToken(refreshToken);
    pendingRefreshes.set(refreshToken, pending);
    pending.then(
      // کمی نگه داشته می‌شود برای درخواست‌هایی که هنوز توکن قدیمی دارند.
      () => setTimeout(() => pendingRefreshes.delete(refreshToken), 10_000),
      () => pendingRefreshes.delete(refreshToken)
    );
  }

  return pending;
}


async function sendBackendRequest(
  request: NextRequest,
  endpoint: string,
  accessToken: string,
  body?: ArrayBuffer
): Promise<Response> {
  const headers = new Headers();

  headers.set("Authorization", `Bearer ${accessToken}`);
  headers.set("Accept", "application/json");

  const contentType = request.headers.get("content-type");

  if (contentType) {
    headers.set("Content-Type", contentType);
  }

  // آدرس Backend باید با اسلش پایانی ارسال شود.
  const normalizedBaseUrl = API_BASE_URL.replace(/\/+$/, "");
  const normalizedEndpoint = endpoint.replace(/^\/+|\/+$/g, "");

  const targetUrl =
    `${normalizedBaseUrl}/${normalizedEndpoint}/` +
    request.nextUrl.search;

  const isRead = request.method === "GET" || request.method === "HEAD";

  // برای ثبت/ویرایش از اتصال تازه استفاده کن (اتصال قدیمیِ بسته‌شده باعث خطای ۵۰۰ می‌شود).
  if (!isRead) headers.set("Connection", "close");

  const send = () =>
    fetch(targetUrl, {
      method: request.method,
      headers,
      body: isRead ? undefined : body,
      cache: "no-store",
      redirect: "follow",
    });

  try {
    return await send();
  } catch (error) {
    // فقط خواندن تکرار می‌شود تا رکورد تکراری ساخته نشود.
    if (!isRead) throw error;
    return send();
  }
}

async function handler(
  request: NextRequest,
  context: RouteContext
) {
  try {
    // بررسی Origin برای درخواست‌های تغییردهنده اطلاعات
    const origin = request.headers.get("origin");

    if (
      request.method !== "GET" &&
      request.method !== "HEAD" &&
      request.method !== "OPTIONS"
    ) {
      if (origin && origin !== request.nextUrl.origin) {
        return jsonResponse("درخواست غیرمجاز است.", 403);
      }
    }

    const { path } = await context.params;

    if (!path || path.length === 0) {
      return jsonResponse("مسیر API معتبر نیست.", 400);
    }

    const endpoint = path
      .map((segment) => encodeURIComponent(segment))
      .join("/");

    const cookieStore = await cookies();

    let accessToken =
      cookieStore.get(TOKEN_KEYS.access)?.value ?? null;

    let refreshToken =
      cookieStore.get(TOKEN_KEYS.refresh)?.value ?? null;

    const body =
      request.method === "GET" || request.method === "HEAD"
        ? undefined
        : await request.arrayBuffer();

    let refreshedAccess: string | null = null;
    let refreshedRefresh: string | null = null;
    let refreshAttempted = false;

    // اگر Access Token وجود ندارد، از Refresh Token استفاده کن.
    if (!accessToken) {
      if (!refreshToken) {
        const response = jsonResponse(
          "احراز هویت لازم است.",
          401
        );

        clearAuthCookies(response);
        return response;
      }

      refreshAttempted = true;

      const refreshed = await refreshAccessToken(refreshToken);

      if (!refreshed) {
        const response = jsonResponse(
          "نشست شما منقضی شده است. دوباره وارد شوید.",
          401
        );

        clearAuthCookies(response);
        return response;
      }

      accessToken = refreshed.access!;
      refreshedAccess = refreshed.access!;
      refreshedRefresh = refreshed.refresh ?? null;

      refreshToken = refreshedRefresh ?? refreshToken;
    }

    // ارسال درخواست اصلی به Backend
    let upstream = await sendBackendRequest(
      request,
      endpoint,
      accessToken,
      body
    );

    // اگر Access منقضی شده باشد، یک بار Refresh و Retry کن.
    if (
      upstream.status === 401 &&
      refreshToken &&
      !refreshAttempted
    ) {
      refreshAttempted = true;

      const refreshed = await refreshAccessToken(refreshToken);

      if (!refreshed) {
        const response = jsonResponse(
          "نشست شما منقضی شده است. دوباره وارد شوید.",
          401
        );

        clearAuthCookies(response);
        return response;
      }

      accessToken = refreshed.access!;
      refreshedAccess = refreshed.access!;
      refreshedRefresh = refreshed.refresh ?? null;

      upstream = await sendBackendRequest(
        request,
        endpoint,
        accessToken,
        body
      );
    }

    // دریافت پاسخ Backend
    const responseBody = await upstream.arrayBuffer();

    const response = new NextResponse(
      [204, 205, 304].includes(upstream.status)
        ? null
        : responseBody,
      {
        status: upstream.status,
        headers: {
          "Content-Type":
            upstream.headers.get("content-type") ??
            "application/json",
          "Cache-Control": "no-store",
        },
      }
    );

    // ذخیره Access و Refresh جدید
    if (refreshedAccess) {
      setAuthCookies(
        response,
        refreshedAccess,
        refreshedRefresh
      );
    }

    // اگر Backend همچنان 401 برگرداند، نشست را پاک کن.
    if (upstream.status === 401) {
      clearAuthCookies(response);
      return response;
    }

    // پس از تغییر موفق رمز، اجبار تغییر رمز را بردار.
    const normalizedEndpoint = endpoint.replace(/\/+$/, "");

    if (
      normalizedEndpoint ===
        "accounts/api/v1/change-password" &&
      upstream.ok
    ) {
      try {
        const responseData = JSON.parse(
          new TextDecoder().decode(responseBody)
        );

        if (responseData.success === true) {
          response.cookies.set(
            PASSWORD_CHANGE_COOKIE,
            "",
            {
              httpOnly: true,
              secure: isProduction,
              sameSite: "lax",
              path: "/",
              maxAge: 0,
            }
          );
        }
      } catch {
        // اگر پاسخ JSON معتبر نبود، Cookie پاک نمی‌شود.
      }
    }

    return response;
  } catch (error) {
    console.error("[Backend Proxy Error]", error);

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
