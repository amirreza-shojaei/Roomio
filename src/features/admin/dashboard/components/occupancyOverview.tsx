
import Link from "next/link";
import { Building2, ChevronLeft } from "lucide-react";

import { buildingOccupancy } from "../data/mock-dashboard";

export default function OccupancyOverview() {
  return (
    <section className="rounded-2xl border border-border bg-card p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="font-bold text-foreground">
            وضعیت ظرفیت خوابگاه‌ها
          </h2>

          <p className="mt-1 text-xs text-muted-foreground">
            مقایسه ظرفیت اشغال‌شده ساختمان‌ها
          </p>
        </div>

        <Link
          href="/admin/buildings"
          className="flex shrink-0 items-center gap-1 text-xs font-medium text-primary hover:opacity-75"
        >
          مشاهده جزئیات
          <ChevronLeft size={16} />
        </Link>
      </div>

      <div className="mt-7 space-y-6">
        {buildingOccupancy.map((building) => {
          const percentage = Math.round(
            (building.occupied / building.capacity) * 100,
          );

          return (
            <div key={building.id}>
              <div className="mb-3 flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-card-secondary text-muted-foreground">
                    <Building2 size={19} />
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-foreground">
                      {building.name}
                    </p>

                    <p className="mt-1 text-xs text-muted-foreground">
                      {building.code} · {building.occupied.toLocaleString("fa-IR")} از{" "}
                      {building.capacity.toLocaleString("fa-IR")} تخت
                    </p>
                  </div>
                </div>

                <span className="shrink-0 text-sm font-bold text-foreground">
                  {percentage.toLocaleString("fa-IR")}٪
                </span>
              </div>

              <div className="h-2.5 overflow-hidden rounded-full bg-card-secondary">
                <div
                  className={`h-full rounded-full transition-all ${building.color}`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
