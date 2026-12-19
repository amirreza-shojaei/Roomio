"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";

import { useAuth } from "../context/authContext";
import { AUTH_ROUTES } from "../lib/constants";
import { homePathForRole } from "../lib/role";

/**
 * Ensures only authenticated users reach change-password.
 * If password change is no longer required, send them home.
 */
export function PasswordChangeGuard({ children }: { children: ReactNode }) {
  const router = useRouter();
  const { status, user, isAuthenticated } = useAuth();

  useEffect(() => {
    if (status === "loading") return;

    if (!isAuthenticated || !user) {
      router.replace(AUTH_ROUTES.login);
      return;
    }

    if (!user.mustChangePassword) {
      router.replace(homePathForRole(user.role));
    }
  }, [status, isAuthenticated, user, router]);

  if (status === "loading") {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-background text-sm text-muted-foreground">
        در حال بارگذاری...
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return null;
  }

  return <>{children}</>;
}
