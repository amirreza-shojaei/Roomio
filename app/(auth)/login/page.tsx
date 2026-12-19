"use client";

import AuthPage from "@/src/features/auth/components/authPage";
import { GuestGuard } from "@/src/features/auth/components/GuestGuard";

export default function LoginPage() {
  return (
    <GuestGuard>
      <AuthPage />
    </GuestGuard>
  );
}
