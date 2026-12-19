"use client";

import ChangePasswordPage from "@/src/features/auth/changePassword/changePasswordPage";
import { PasswordChangeGuard } from "@/src/features/auth/components/PasswordChangeGuard";

export default function ChangePassword() {
  return (
    <PasswordChangeGuard>
      <ChangePasswordPage />
    </PasswordChangeGuard>
  );
}
