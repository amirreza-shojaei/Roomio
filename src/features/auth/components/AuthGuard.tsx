"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";

import { useAuth } from "../context/authContext";
import { AUTH_ROUTES } from "../lib/constants";
import { isAdminRole, isStudentRole } from "../lib/role";
import type { AppRole } from "../types/auth.types";

interface AuthGuardProps {
  children: ReactNode;
  /** Which app area this tree belongs to. */
  role: AppRole;
}

/**
 * Client-side route guard for authenticated areas.
 * - Waits for bootstrap
 * - Redirects guests to login
 * - Enforces must_change_password → change-password
 * - Enforces role match (student ↔ admin)
 */
export function AuthGuard({ children, role }: AuthGuardProps) {
  const router = useRouter();
  const { status, user, isAuthenticated } = useAuth();

  useEffect(() => {
    if (status === "loading") return;

    if (!isAuthenticated || !user) {
      router.replace(AUTH_ROUTES.login);
      return;
    }

    if (user.mustChangePassword) {
      router.replace(AUTH_ROUTES.changePassword);
      return;
    }

    if (role === "admin" && !isAdminRole(user.role)) {
      router.replace("/dashboard");
      return;
    }

    if (role === "student" && !isStudentRole(user.role)) {
      router.replace("/admin/dashboard");
      return;
    }
  }, [status, isAuthenticated, user, role, router]);

  if (status === "loading") {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-background text-sm text-muted-foreground">
        در حال بررسی نشست کاربری...
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return null;
  }

  if (user.mustChangePassword) {
    return null;
  }

  if (role === "admin" && !isAdminRole(user.role)) {
    return null;
  }

  if (role === "student" && !isStudentRole(user.role)) {
    return null;
  }

  return <>{children}</>;
}
