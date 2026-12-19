"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "../contexts/authContext";
import { Eye, EyeOff} from "lucide-react";

export default function LoginForm() {
  const router = useRouter();
  const { login } = useAuthStore();

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!identifier.trim() || !password) {
      setError("نام کاربری یا ایمیل و رمز عبور را وارد کنید.");
      return;
    }

    setLoading(true);

    try {
      const value = identifier.trim();
      const isEmail = value.includes("@");

      await login({
        [isEmail ? "email" : "username"]: value,
        password,
      } as { email?: string; username?: string; password: string });

      router.replace("/dashboard");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "ورود ناموفق بود. دوباره تلاش کنید."
      );
    } finally {
      setLoading(false);
    }
  }
  return (
    <form className="auth-form" onSubmit={handleSubmit}>
<label className="auth-field">
      <span className="auth-field-label"> نام کاربری یا شماره دانشجویی</span>

      <span className="auth-input-shell">
        <input
            value={identifier}
            onChange={(event) => setIdentifier(event.target.value)}
            autoComplete="username"
            disabled={loading}
            placeholder="نام کاربری یا شماره دانشجویی خود را وارد کنید"
        />
      </span>
    </label>

      <label className="auth-field">
      <span className="auth-field-label">رمز عبور</span>

      <span className="auth-input-shell">
        <input
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder="رمز عبور خود را وارد کنید"
            className="h-full w-full bg-transparent text-sm outline-none placeholder:text-muted"
            disabled={loading}
        />

                  <button
            type="button"
            onClick={() => setShowPassword((value) => !value)}
            aria-label={showPassword ? "پنهان کردن رمز" : "نمایش رمز"}
            className="shrink-0 text-muted hover:text-foreground"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
      </span>
    </label>
      {error && (
        <p className="auth-message" role="status">
          {error}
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
