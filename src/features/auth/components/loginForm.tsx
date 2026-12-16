"use client";

import type { FormEvent } from "react";
import AuthField from "./authField";

type LoginFormProps = {
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  message?: string;
  error?: string | null;
  loading?: boolean;
};

export default function LoginForm({
  onSubmit,
  message,
  error,
  loading = false,
}: LoginFormProps) {
  return (
    <form className="auth-form" onSubmit={onSubmit} noValidate>
      <AuthField
        label="شماره دانشجویی یا ایمیل"
        name="identity"
        placeholder="مثلاً ۴۰۱۱۲۳۴۵ یا name@uni.ac.ir"
        autoComplete="username"
      />

      <AuthField
        label="رمز عبور"
        name="password"
        placeholder="رمز عبور خود را وارد کنید"
        type="password"
        autoComplete="current-password"
      />

      {error && (
        <p className="auth-message auth-message-error" role="alert">
          {error}
        </p>
      )}

      {!error && message && (
        <p className="auth-message" role="status">
          {message}
        </p>
      )}

      <button
        className="auth-primary-button"
        type="submit"
        disabled={loading}
        aria-busy={loading}
      >
        {loading ? "در حال ورود..." : "ورود به سامانه"}
        {!loading && <span aria-hidden="true">←</span>}
      </button>
    </form>
  );
}
