"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, UserRound, Settings, LogOut } from "lucide-react";
import { useAuthOptional } from "@/src/features/auth/context/authContext";
import { isAdminRole } from "@/src/features/auth/lib/role";

export default function UserMenu() {
  const [open, setOpen] = useState(false);
  const auth = useAuthOptional();

  const displayName = auth?.user
    ? `${auth.user.firstName} ${auth.user.lastName}`.trim() ||
      auth.user.email ||
      "کاربر"
    : "کاربر";

  const initial = displayName.charAt(0) || "ک";

  const profileHref =
    auth?.user && isAdminRole(auth.user.role) ? "/admin/dashboard" : "/profile";

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="
          flex items-center gap-2 rounded-xl
          p-1.5 transition-colors
          hover:bg-card-secondary
        "
      >
        <span className="hidden text-sm font-medium text-foreground sm:block">
          {displayName}
        </span>

        <span
          className="
          flex h-9 w-9 items-center justify-center
          rounded-xl bg-primary text-primary-foreground
          font-bold
        "
        >
          {initial}
        </span>

        <ChevronDown
          size={15}
          className="hidden text-muted-foreground sm:block"
        />
      </button>

      {open && (
        <div
          className="
          absolute left-0 top-12 z-50
          w-52 rounded-xl border border-border
          bg-card p-2 shadow-xl
        "
        >
          <Link
            href={profileHref}
            onClick={() => setOpen(false)}
            className="
              flex items-center gap-3 rounded-lg
              px-3 py-2.5 text-sm text-foreground
              hover:bg-card-secondary
            "
          >
            <UserRound size={17} />
            پروفایل من
          </Link>

          <Link
            href="/settings"
            onClick={() => setOpen(false)}
            className="
              flex items-center gap-3 rounded-lg
              px-3 py-2.5 text-sm text-foreground
              hover:bg-card-secondary
            "
          >
            <Settings size={17} />
            تنظیمات
          </Link>

          {auth?.logout && (
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                auth.logout();
              }}
              className="
                flex w-full items-center gap-3 rounded-lg
                px-3 py-2.5 text-sm text-red-600
                hover:bg-red-50
              "
            >
              <LogOut size={17} />
              خروج از حساب
            </button>
          )}
        </div>
      )}
    </div>
  );
}
