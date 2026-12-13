
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

import { quickActions } from "../data/mock-dashboard";

export default function QuickActions() {
  return (
    <section className="rounded-2xl border border-border bg-card p-5 sm:p-6">
      <div>
        <h2 className="font-bold text-foreground">
          دسترسی سریع
        </h2>

        <p className="mt-1 text-xs text-muted-foreground">
          عملیات پرکاربرد مدیریت خوابگاه
        </p>
      </div>

      <div className="mt-5 space-y-2">
        {quickActions.map((action) => {
          const Icon = action.icon;

          return (
            <Link
              key={action.href}
              href={action.href}
              className="group flex items-center gap-3 rounded-xl p-3 transition-colors hover:bg-card-secondary"
            >
              <div
                className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${action.color}`}
              >
                <Icon size={19} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-foreground">
                  {action.title}
                </p>

                <p className="mt-1 text-xs text-muted-foreground">
                  {action.description}
                </p>
              </div>

              <ChevronLeft
                size={17}
                className="shrink-0 text-muted-foreground transition-transform group-hover:-translate-x-1"
              />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
