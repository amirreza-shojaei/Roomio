
"use client";

import { create } from "zustand";
import Cookies from "js-cookie";

import { TOKEN_KEYS } from "@/src/lib/api/constants";
import type { AuthUser } from "../types/auth.types";
import { authApi } from "../api/authApi";

// ============================================
// Auth State
// ============================================

type AuthState =
  | {
      status: "loading";
      user: null;
    }
  | {
      status: "unauthenticated";
      user: null;
    }
  | {
      status: "authenticated";
      user: AuthUser;
    };

// ============================================
// Auth Actions
// ============================================

interface AuthActions {
  setUser: (user: AuthUser | null) => void;

  login: (payload: {
    username?: string;
    email?: string;
    password: string;
  }) => Promise<AuthUser>;

  logout: () => void;

  fetchMe: () => Promise<void>;

  initialize: () => Promise<void>;
}

type AuthStore = AuthState & AuthActions;

// ============================================
// Cookie Configuration
// ============================================

const cookieOptions = {
  expires: 1,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict" as const,
  path: "/",
};

const setRoleCookie = (role: AuthUser["role"]) => {
  Cookies.set(TOKEN_KEYS.role, role, cookieOptions);
};

const clearAuthCookies = () => {
  Cookies.remove(TOKEN_KEYS.access, { path: "/" });
  Cookies.remove(TOKEN_KEYS.refresh, { path: "/" });
  Cookies.remove(TOKEN_KEYS.role, { path: "/" });
};

// ============================================
// User Validation
// ============================================

const isAllowedRole = (
  role: unknown
): role is AuthUser["role"] => {
  return (
    role === "STUDENT" ||
    role === "ORGANIZATION_ADMIN"
  );
};

// ============================================
// Auth Store
// ============================================

export const useAuthStore = create<AuthStore>()((set, get) => ({
  // Initial State
  status: "loading",
  user: null,

  // ------------------------------------------
  // Set User
  // ------------------------------------------

  setUser: (user) => {
    if (!user) {
      Cookies.remove(TOKEN_KEYS.role, { path: "/" });

      set({
        status: "unauthenticated",
        user: null,
      });

      return;
    }

    setRoleCookie(user.role);

    set({
      status: "authenticated",
      user,
    });
  },

  // ------------------------------------------
  // Login
  // ------------------------------------------

  login: async (payload) => {
    set({
      status: "loading",
      user: null,
    });

    try {
      const response = await authApi.login(payload);

      if (
        !response.success ||
        !response.user ||
        !response.tokens
      ) {
        throw new Error(
          response.message || "ورود ناموفق بود"
        );
      }

      const role = response.user.role;

      if (!isAllowedRole(role)) {
        throw new Error(
          "این حساب اجازه ورود به پنل را ندارد."
        );
      }

      // Access Token
      Cookies.set(
        TOKEN_KEYS.access,
        response.tokens.access,
        cookieOptions
      );

      // Refresh Token
      Cookies.set(
        TOKEN_KEYS.refresh,
        response.tokens.refresh,
        {
          ...cookieOptions,
          expires: 7,
        }
      );

      // Role
      setRoleCookie(role);

      const user: AuthUser = {
        id: response.user.id,
        username: response.user.username,
        first_name: response.user.first_name,
        last_name: response.user.last_name,
        email: response.user.email,
        role,
      };

      set({
        status: "authenticated",
        user,
      });

      return user;
    } catch (error) {
      clearAuthCookies();

      set({
        status: "unauthenticated",
        user: null,
      });

      throw error;
    }
  },

  // ------------------------------------------
  // Logout
  // ------------------------------------------

  logout: () => {
    clearAuthCookies();

    set({
      status: "unauthenticated",
      user: null,
    });
  },

  // ------------------------------------------
  // Fetch Current User
  // ------------------------------------------

  fetchMe: async () => {
    set({
      status: "loading",
      user: null,
    });

    try {
      const response = await authApi.getMe();

      if (
        !response.success ||
        !response.user ||
        !isAllowedRole(response.user.role)
      ) {
        get().logout();
        return;
      }

      const user: AuthUser = {
        id: response.user.id,
        username: response.user.username,
        first_name: response.user.first_name,
        last_name: response.user.last_name,
        email: response.user.email,
        role: response.user.role,
      };

      // Synchronize Role Cookie
      setRoleCookie(user.role);

      set({
        status: "authenticated",
        user,
      });
    } catch {
      get().logout();
    }
  },

  // ------------------------------------------
  // Initialize Authentication
  // ------------------------------------------

  initialize: async () => {
    set({
      status: "loading",
      user: null,
    });

    const accessToken = Cookies.get(TOKEN_KEYS.access);

    if (!accessToken) {
      get().logout();
      return;
    }

    await get().fetchMe();
  },
}));
