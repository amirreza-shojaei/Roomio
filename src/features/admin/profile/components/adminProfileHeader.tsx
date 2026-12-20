
import {
  ShieldCheck,
  Camera,
  UserRound,
} from "lucide-react";

import type { AdminProfile } from "../types/adminProfile.types";

interface Props {
  profile: AdminProfile;
  onAvatarChange: (avatar: string | null) => void;
}

export default function AdminProfileHeader({
  profile,
  onAvatarChange,
}: Props) {
  function handleAvatarChange(
    event: React.ChangeEvent<HTMLInputElement>,
  ) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) return;

    if (file.size > 2 * 1024 * 1024) {
      alert("حجم تصویر نباید بیشتر از ۲ مگابایت باشد.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === "string") {
        onAvatarChange(reader.result);
      }
    };

    reader.readAsDataURL(file);
    event.target.value = "";
  }

  return (
    <section className="relative overflow-hidden rounded-2xl border border-border bg-card p-5 sm:p-7">
      <div className="absolute left-0 top-0 h-32 w-32 rounded-full bg-primary/10 blur-3xl" />

      <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center">
        <div className="relative w-fit">
          <div className="flex size-24 items-center justify-center overflow-hidden rounded-2xl border-4 border-background bg-primary/10 text-primary">
            {profile.avatar ? (
              <img
                src={profile.avatar}
                alt="تصویر مدیر"
                className="h-full w-full object-cover"
              />
            ) : (
              <UserRound size={42} />
            )}
          </div>

          <label className="absolute -bottom-2 -left-2 flex size-9 cursor-pointer items-center justify-center rounded-xl border border-border bg-card text-foreground shadow-md transition-colors hover:text-primary">
            <Camera size={17} />

            <input
              type="file"
              accept="image/*"
              onChange={handleAvatarChange}
              className="hidden"
            />
          </label>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-xl font-extrabold text-foreground">
              {profile.firstName} {profile.lastName}
            </h1>

            <span className="flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-medium text-primary">
              <ShieldCheck size={14} />
              مدیر سیستم
            </span>
          </div>

          <p className="mt-2 text-sm text-muted-foreground">
            {profile.position}
          </p>

          <p className="mt-2 text-xs text-muted-foreground">
            {profile.email}
          </p>
        </div>

        <div className="rounded-xl border border-border bg-background px-4 py-3">
          <p className="text-[11px] text-muted-foreground">
            کد پرسنلی
          </p>

          <p className="mt-1 font-bold text-foreground">
            {profile.employeeCode}
          </p>
        </div>
      </div>
    </section>
  );
}
