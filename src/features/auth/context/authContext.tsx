"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";

import { authApi } from "../api/authApi";
import {
  clearTokens,
  getAccessToken,
  setRoleCookie,
  setTokens,
} from "../lib/tokenStorage";
import { homePathForRole, toAppRole } from "../lib/role";
import { AUTH_ROUTES } from "../lib/constants";
import {
  mapApiUser,
  type AuthUser,
  type LoginPayload,
} from "../types/auth.types";
import { getErrorMessage } from "@/src/lib/api/errors";

type AuthStatus = "loading" | "authenticated" | "unauthenticated";

interface AuthContextValue {
  user: AuthUser | null;
  status: AuthStatus;
  isAuthenticated: boolean;
  login: (payload: LoginPayload) => Promise<void>;
  logout: () => void;
  /** Re-fetch /me and update user (when allowed by backend). */
  refreshUser: () => Promise<void>;
  /** Mark password as changed locally after successful change-password. */
  markPasswordChanged: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const USER_CACHE_KEY = "dorm_auth_user";

function readCachedUser(): AuthUser | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(USER_CACHE_KEY);
    return raw ? (JSON.parse(raw) as AuthUser) : null;
  } catch {
    return null;
  }
}

function writeCachedUser(user: AuthUser | null): void {
  if (typeof window === "undefined") return;
  if (!user) {
    localStorage.removeItem(USER_CACHE_KEY);
    return;
  }
  localStorage.setItem(USER_CACHE_KEY, JSON.stringify(user));
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [status, setStatus] = useState<AuthStatus>("loading");

  const persistUser = useCallback((next: AuthUser | null) => {
    setUser(next);
    writeCachedUser(next);
    if (next) {
      setRoleCookie(toAppRole(next.role));
    }
  }, []);

  const bootstrap = useCallback(async () => {
    const access = getAccessToken();
    if (!access) {
      persistUser(null);
      setStatus("unauthenticated");
      return;
    }

    // Hydrate from cache immediately for snappy UI.
    const cached = readCachedUser();
    if (cached) {
      persistUser(cached);
      setStatus("authenticated");
    }

    // Users who must change password cannot call /me (backend permission).
    if (cached?.mustChangePassword) {
      setStatus("authenticated");
      return;
    }

    try {
      const res = await authApi.me();
      const mapped = mapApiUser({
        ...res.user,
        must_change_password: cached?.mustChangePassword ?? false,
      });
      persistUser(mapped);
      setStatus("authenticated");
    } catch {
      // Token invalid / expired and refresh failed inside client.
      clearTokens();
      persistUser(null);
      setStatus("unauthenticated");
    }
  }, [persistUser]);

  useEffect(() => {
    void bootstrap();
  }, [bootstrap]);

  const login = useCallback(
    async (payload: LoginPayload) => {
      const res = await authApi.login(payload);

      if (!res.success || !res.tokens?.access || !res.tokens?.refresh) {
        throw new Error(res.message || "ورود ناموفق بود.");
      }

      setTokens({
        access: res.tokens.access,
        refresh: res.tokens.refresh,
      });

      const mapped = mapApiUser(res.user);
      persistUser(mapped);
      setStatus("authenticated");

      if (mapped.mustChangePassword) {
        router.replace(AUTH_ROUTES.changePassword);
        return;
      }

      router.replace(homePathForRole(mapped.role));
    },
    [persistUser, router],
  );

  const logout = useCallback(() => {
    clearTokens();
    persistUser(null);
    setStatus("unauthenticated");
    router.replace(AUTH_ROUTES.login);
  }, [persistUser, router]);

  const refreshUser = useCallback(async () => {
    try {
      const res = await authApi.me();
      const mapped = mapApiUser({
        ...res.user,
        must_change_password: false,
      });
      persistUser(mapped);
      setStatus("authenticated");
    } catch (error) {
      // Surface for callers; also clear session on hard auth failure.
      if (
        error &&
        typeof error === "object" &&
        "status" in error &&
        (error as { status: number }).status === 401
      ) {
        logout();
      }
      throw error;
    }
  }, [logout, persistUser]);

  const markPasswordChanged = useCallback(() => {
    setUser((prev) => {
      if (!prev) return prev;
      const next = { ...prev, mustChangePassword: false };
      writeCachedUser(next);
      return next;
    });
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      status,
      isAuthenticated: status === "authenticated" && !!user,
      login,
      logout,
      refreshUser,
      markPasswordChanged,
    }),
    [user, status, login, logout, refreshUser, markPasswordChanged],
  );

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth باید داخل AuthProvider استفاده شود.");
  }
  return ctx;
}

/** Safe optional access when provider might not wrap a tree (tests / storybook). */
export function useAuthOptional(): AuthContextValue | null {
  return useContext(AuthContext);
}

export { getErrorMessage };
