
"use client";

import { create } from "zustand";
import Cookies from "js-cookie";

import { TOKEN_KEYS } from "@/src/lib/api/constants";
import type { AuthUser, MeResponse } from "../types/auth.types";
import { authApi } from "../api/authApi";

// ============================================
// Organization Types
// ============================================

export interface PrimaryOrganization {
  address: string;
  contact_email: string;
  contact_phone: string;
  description: string;
  id: number;
  is_active: boolean;
  name: string;
  type: string;
}

// ============================================
// Auth State
// ============================================

type AuthState =
  | {
      status: "loading";
      user: null;
      organization: null;
    }
  | {
      status: "unauthenticated";
      user: null;
      organization: null;
    }
  | {
      status: "authenticated";
      user: AuthUser;
      organization: PrimaryOrganization | null;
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
// Extract Organization Context
// ============================================

const getOrganizationFromResponse = (
  response: MeResponse
): PrimaryOrganization | null => {
  if (response.user.role !== "ORGANIZATION_ADMIN") {
    return null;
  }

  return (
    response.context?.organization_admin
      ?.primary_organization ?? null
  );
};

// ============================================
// Auth Store
// ============================================

export const useAuthStore = create<AuthStore>()((set, get) => ({
  // Initial State
  status: "loading",
  user: null,
  organization: null,

  // ------------------------------------------
  // Set User
  // ------------------------------------------

  setUser: (user) => {
    if (!user) {
      Cookies.remove(TOKEN_KEYS.role, { path: "/" });

      set({
        status: "unauthenticated",
        user: null,
        organization: null,
      });

      return;
    }

    setRoleCookie(user.role);

    set({
      status: "authenticated",
      user,
      organization: null,
    });
  },

  // ------------------------------------------
  // Login
  // ------------------------------------------

  login: async (payload) => {
    set({
      status: "loading",
      user: null,
      organization: null,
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

      Cookies.set(
        TOKEN_KEYS.access,
        response.tokens.access,
        cookieOptions
      );

      Cookies.set(
        TOKEN_KEYS.refresh,
        response.tokens.refresh,
        {
          ...cookieOptions,
          expires: 7,
        }
      );

      setRoleCookie(role);

const user: AuthUser = {
  id: response.user.id,
  username: response.user.username,
  first_name: response.user.first_name,
  last_name: response.user.last_name,
  email: response.user.email,
  role,
  must_change_password: response.user.must_change_password,
};

      // Login response does not provide organization context.
      // Fetch the authenticated user's complete profile.
      const meResponse = await authApi.getMe();

      if (
        !meResponse.success ||
        !meResponse.user ||
        !isAllowedRole(meResponse.user.role)
      ) {
        throw new Error("دریافت اطلاعات حساب کاربری ناموفق بود.");
      }

const authenticatedUser: AuthUser = {
  id: meResponse.user.id,
  username: meResponse.user.username,
  first_name: meResponse.user.first_name,
  last_name: meResponse.user.last_name,
  email: meResponse.user.email,
  role: meResponse.user.role,

  must_change_password:
    meResponse.user.must_change_password,
};

      const organization =
        getOrganizationFromResponse(meResponse);

      setRoleCookie(authenticatedUser.role);

      set({
        status: "authenticated",
        user: authenticatedUser,
        organization,
      });

      return authenticatedUser;
    } catch (error) {
      clearAuthCookies();

      set({
        status: "unauthenticated",
        user: null,
        organization: null,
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
      organization: null,
    });
  },

  // ------------------------------------------
  // Fetch Current User
  // ------------------------------------------

  fetchMe: async () => {
    set({
      status: "loading",
      user: null,
      organization: null,
    });

    try {
      const response: MeResponse = await authApi.getMe();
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
  must_change_password:
    response.user.must_change_password,
};

      const organization =
        getOrganizationFromResponse(response);

      setRoleCookie(user.role);

      set({
        status: "authenticated",
        user,
        organization,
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
      organization: null,
    });

    const accessToken = Cookies.get(TOKEN_KEYS.access);

    if (!accessToken) {
      get().logout();
      return;
    }

    await get().fetchMe();
  },
}));
