
import {
  UserRound,
  Mail,
  Phone,
  BriefcaseBusiness,
  CalendarDays,
  Pencil,
} from "lucide-react";

import type { AdminProfile } from "../types/adminProfile.types";

interface Props {
  profile: AdminProfile;
  onEdit: () => void;
}

export default function AdminPersonalInfo({
  profile,
  onEdit,
}: Props) {
  const items = [
    {
      label: "نام",
      value: profile.firstName,
      icon: UserRound,
    },
    {
      label: "نام خانوادگی",
      value: profile.lastName,
      icon: UserRound,
    },
    {
      label: "ایمیل",
      value: profile.email,
      icon: Mail,
    },
    {
      label: "شماره تماس",
      value: profile.phone,
      icon: Phone,
    },
    {
      label: "سمت سازمانی",
      value: profile.position,
      icon: BriefcaseBusiness,
    },
    {
      label: "تاریخ ایجاد حساب",
      value: new Date(profile.createdAt).toLocaleDateString("fa-IR"),
      icon: CalendarDays,
    },
  ];

  return (
    <section className="rounded-2xl border border-border bg-card">
      <div className="flex items-center justify-between border-b border-border p-5">
        <div>
          <h2 className="font-bold text-foreground">
            اطلاعات شخصی
          </h2>

          <p className="mt-1 text-xs text-muted-foreground">
            اطلاعات حساب کاربری مدیر
          </p>
        </div>

        <button
          type="button"
          onClick={onEdit}
          className="flex items-center gap-2 rounded-xl bg-primary/10 px-3 py-2 text-xs font-medium text-primary transition-colors hover:bg-primary/20"
        >
          <Pencil size={15} />
          ویرایش اطلاعات
        </button>
      </div>

      <div className="grid gap-5 p-5 sm:grid-cols-2">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div key={item.label} className="flex items-start gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-card-secondary text-muted-foreground">
                <Icon size={18} />
              </div>

              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">
                  {item.label}
                </p>

                <p className="mt-1 break-words text-sm font-semibold text-foreground">
                  {item.value}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
