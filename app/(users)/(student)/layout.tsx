"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import DashboardShell from "@/src/components/layouts/dashboardShell";
import { RequestsProvider } from "@/src/features/student/requests/context/requestsContext";
import { useAuthStore } from "@/src/features/auth/contexts/authContext";
import Loading from "@/src/components/ui/loading";

const Roles = {
  ORGANIZATION_ADMIN: "admin",
  STUDENT: "student",
} as const;

export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const { user, status } = useAuthStore();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/login");
    }
  }, [status, router]);

  if (status === "loading") {
    return <Loading variant="page" />;
  }

  if (status !== "authenticated" || !user) {
    // در حین ریدایرکت، لودینگ نشان بده (نه null خالی)
    return <Loading variant="page" />;
  }

  const variant = Roles[user.role];

  return (
    <RequestsProvider>
      <DashboardShell variant={variant}>{children}</DashboardShell>
    </RequestsProvider>
  );
}
