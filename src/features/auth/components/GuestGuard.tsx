"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";

import { useAuth } from "../context/authContext";
import { AUTH_ROUTES } from "../lib/constants";
import { homePathForRole } from "../lib/role";

/**
 * Prevents authenticated users from seeing login while already signed in.
 * Users who still must change password are sent to that flow.
 */
export function GuestGuard({ children }: { children: ReactNode }) {
  const router = useRouter();
  const { status, user, isAuthenticated } = useAuth();

  useEffect(() => {
    if (status === "loading") return;

    if (isAuthenticated && user) {
      if (user.mustChangePassword) {
        router.replace(AUTH_ROUTES.changePassword);
        return;
      }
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

  if (isAuthenticated && user) {
    return null;
  }

  return <>{children}</>;
}
