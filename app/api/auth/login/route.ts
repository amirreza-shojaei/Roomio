
import { NextRequest, NextResponse } from "next/server";
import { API_BASE_URL } from "@/src/lib/api/constants";

const ACCESS_COOKIE = "roomio_access";
const REFRESH_COOKIE = "roomio_refresh";
const ROLE_COOKIE = "roomio_role";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const identity = String(body.identity ?? "").trim();
    const password = String(body.password ?? "");

    if (!identity || !password) {
      return NextResponse.json(
        { success: false, message: "اطلاعات ورود ناقص است." },
        { status: 400 }
      );
    }

    const isEmail = identity.includes("@");

    const response = await fetch(
      `${API_BASE_URL}/accounts/api/v1/login/`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          ...(isEmail
            ? { email: identity }
            : { username: identity }),
          password,
        }),
        cache: "no-store",
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      return NextResponse.json(
        {
          success: false,
          message: data.message ?? "ورود ناموفق بود.",
        },
        { status: response.status }
      );
    }

    const result = NextResponse.json({
      success: true,
      message: data.message,
      user: data.user,
    });

    const secure = process.env.NODE_ENV === "production";

    result.cookies.set(ACCESS_COOKIE, data.tokens.access, {
      httpOnly: true,
      secure,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 15,
    });

    result.cookies.set(REFRESH_COOKIE, data.tokens.refresh, {
      httpOnly: true,
      secure,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    result.cookies.set(ROLE_COOKIE, data.user.role, {
      httpOnly: false,
      secure,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return result;
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "ارتباط با سرور برقرار نشد.",
      },
      { status: 500 }
    );
  }
}
