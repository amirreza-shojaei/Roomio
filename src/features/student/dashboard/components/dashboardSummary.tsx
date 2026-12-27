"use client";

import { ArrowLeft, CheckCircle2, Star, Users } from "lucide-react";

import Link from "next/link";
export default function DashboardSummary() {

  const items = [
    {
      icon: CheckCircle2,
      label: "وضعیت اقامت",
      value: "فعال",
      detail: "تخصیص اتاق و تخت",
      target: "room",
    },
    {
      icon: Users,
      label: "هم‌اتاقی‌ها",
      value:"4 نفر",
      detail: "هم‌اتاقی‌های فعلی",
      target: "roommates",
    },
    {
      icon: Star,
      label: "امتیاز اتاق",
      value: "۴.۵ از ۵",
      detail: "میانگین نظر ساکنان",
      target: "reviews",
    },
  ] as const;
  return (
    <section
      aria-label="اقامت در یک نگاه"
      className="grid gap-3 sm:grid-cols-3"
    >
      {items.map(({ icon: Icon, label, value, detail, target }) => (
        <Link
          key={label}
          href="#"
          className="group flex min-h-25 min-w-0 items-center gap-3 rounded-2xl border border-border bg-card p-4 text-start transition-colors hover:bg-card-secondary xl:gap-4 xl:p-5"
        >
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Icon size={21} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-sm text-muted-foreground">{label}</span>
            <strong className="mt-1 block text-lg leading-snug">{value}</strong>
            <span className="mt-1 block text-xs text-muted-foreground">
              {detail}
            </span>
          </span>
          <ArrowLeft size={15} className="shrink-0 text-primary" />
        </Link>
      ))}
    </section>
  );
}
