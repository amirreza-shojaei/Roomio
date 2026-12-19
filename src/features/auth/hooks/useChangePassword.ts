"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { authApi } from "../api/authApi";
import { useAuth, getErrorMessage } from "../context/authContext";
import { clearTokens } from "../lib/tokenStorage";
import { AUTH_ROUTES } from "../lib/constants";
import type { ChangePasswordPayload } from "../types/auth.types";

export function useChangePassword() {
  const router = useRouter();
  const { markPasswordChanged, logout } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const submit = async (payload: ChangePasswordPayload) => {
    setError(null);
    setSuccess(null);
    setLoading(true);

    try {
      const res = await authApi.changePassword(payload);

      if (!res.success) {
        throw new Error(res.message || "تغییر رمز عبور انجام نشد.");
      }

      markPasswordChanged();
      setSuccess(res.message || "رمز عبور با موفقیت تغییر کرد.");

      // Backend requires re-login after password change (tokens may be invalidated).
      clearTokens();
      setTimeout(() => {
        router.replace(AUTH_ROUTES.login);
      }, 1200);
    } catch (err) {
      setError(
        getErrorMessage(err, "تغییر رمز عبور انجام نشد. دوباره تلاش کنید."),
      );
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { submit, loading, error, success, setError, logout };
}
