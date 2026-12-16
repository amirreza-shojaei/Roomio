"use client";

import { useState } from "react";
import { useAuth, getErrorMessage } from "../context/authContext";
import type { LoginPayload } from "../types/auth.types";

export function useLogin() {
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (payload: LoginPayload) => {
    setError(null);
    setLoading(true);
    try {
      await login(payload);
    } catch (err) {
      setError(getErrorMessage(err, "ورود ناموفق بود. اطلاعات را بررسی کنید."));
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { submit, loading, error, setError };
}
