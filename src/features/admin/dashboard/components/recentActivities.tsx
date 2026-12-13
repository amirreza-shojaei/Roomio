
import { Filter } from "lucide-react";
import { recentActivities } from "../data/mock-dashboard";

export default function RecentActivities() {
  return (
    <section className="rounded-2xl border border-border bg-card p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="font-bold text-foreground">
            فعالیت‌های اخیر
          </h2>

          <p className="mt-1 text-xs text-muted-foreground">
            آخرین رویدادهای ثبت‌شده در سامانه
          </p>
        </div>

        <button
          type="button"
          className="flex shrink-0 items-center gap-2 rounded-lg border border-border px-3 py-2 text-xs text-muted-foreground transition-colors hover:bg-card-secondary"
        >
          <Filter size={15} />
          فیلتر فعالیت‌ها
        </button>
      </div>

      <div className="mt-5 divide-y divide-border">
        {recentActivities.map((activity) => {
          const Icon = activity.icon;

          return (
            <div
              key={activity.id}
              className="flex items-center gap-3 py-4 first:pt-0 last:pb-0"
            >
              <div
                className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${activity.color}`}
              >
                <Icon size={19} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-foreground">
                  {activity.title}
                </p>

                <p className="mt-1 truncate text-xs text-muted-foreground">
                  {activity.description}
                </p>
              </div>

              <time className="shrink-0 text-[11px] text-muted-foreground">
                {activity.time}
              </time>
            </div>
          );
        })}
      </div>
    </section>
  );
}
