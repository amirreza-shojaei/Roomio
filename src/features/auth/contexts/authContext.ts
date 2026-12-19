
"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import Cookies from "js-cookie";

import { TOKEN_KEYS } from "@/src/lib/api/constants";
import type { AuthUser } from "../types/auth.types";
import { authApi } from "../api/authApi";

interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isInitialized: boolean;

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

const cookieOptions = {
  expires: 1,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict" as const,
  path: "/",
};

const setRoleCookie = (role: AuthUser["role"]) => {
  Cookies.set(TOKEN_KEYS.role, role, cookieOptions);
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      isInitialized: false,

      setUser: (user) => {
        if (user) {
          setRoleCookie(user.role);
        } else {
          Cookies.remove(TOKEN_KEYS.role, { path: "/" });
        }

        set({
          user,
          isAuthenticated: !!user,
        });
      },

      login: async (payload) => {
        set({ isLoading: true });

        try {
          const response = await authApi.login(payload);

          if (!response.success || !response.user || !response.tokens) {
            throw new Error(response.message || "ورود ناموفق بود");
          }

          const role = response.user.role;

          if (
            role !== "STUDENT" &&
            role !== "ORGANIZATION_ADMIN"
          ) {
            throw new Error("این حساب اجازه ورود به پنل را ندارد.");
          }

          // ذخیره Access Token
          Cookies.set(
            TOKEN_KEYS.access,
            response.tokens.access,
            cookieOptions
          );

          // ذخیره Refresh Token
          Cookies.set(
            TOKEN_KEYS.refresh,
            response.tokens.refresh,
            {
              ...cookieOptions,
              expires: 7,
            }
          );

          // ذخیره Role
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
            user,
            isAuthenticated: true,
            isLoading: false,
          });

          return user;
        } catch (error) {
          set({ isLoading: false });
          throw error;
        }
      },

      logout: () => {
        Cookies.remove(TOKEN_KEYS.access, { path: "/" });
        Cookies.remove(TOKEN_KEYS.refresh, { path: "/" });
        Cookies.remove(TOKEN_KEYS.role, { path: "/" });

        set({
          user: null,
          isAuthenticated: false,
          isLoading: false,
        });
      },

      fetchMe: async () => {
        try {
          const response = await authApi.getMe();

          if (
            response.success &&
            response.user &&
            (
              response.user.role === "STUDENT" ||
              response.user.role === "ORGANIZATION_ADMIN"
            )
          ) {
            const user: AuthUser = {
              id: response.user.id,
              username: response.user.username,
              first_name: response.user.first_name,
              last_name: response.user.last_name,
              email: response.user.email,
              role: response.user.role,
            };

            // هماهنگ‌سازی Role Cookie با اطلاعات واقعی Backend
            setRoleCookie(user.role);

            set({
              user,
              isAuthenticated: true,
            });
          } else {
            get().logout();
          }
        } catch {
          get().logout();
        }
      },

      initialize: async () => {
        const accessToken = Cookies.get(TOKEN_KEYS.access);

        if (!accessToken) {
          get().logout();
          set({ isInitialized: true });
          return;
        }

        try {
          await get().fetchMe();
        } finally {
          set({ isInitialized: true });
        }
      },
    }),

    {
      name: "roomio-auth-storage",
      storage: createJSONStorage(() => localStorage),

      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
