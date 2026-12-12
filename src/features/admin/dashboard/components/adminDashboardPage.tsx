
import Link from "next/link";
import { Plus } from "lucide-react";

import {
  dashboardStats,
} from "../data/mock-dashboard";

import DashboardStatCard from "./dashboardStatCard";
import OccupancyOverview from "./occupancyOverview";
import QuickActions from "./quickActions";
import RecentActivities from "./recentActivities";

export default function AdminDashboardPage() {
  return (
    <div className="mx-auto w-full max-w-[1600px] space-y-6">
      {/* Page heading */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <span className="text-xs font-medium text-primary">
            مدیریت سامانه
          </span>

          <h2 className="mt-2 text-2xl font-bold text-foreground">
            نمای کلی خوابگاه
          </h2>

          <p className="mt-2 text-sm text-muted-foreground">
            وضعیت کلی ساختمان‌ها، دانشجویان و درخواست‌های خوابگاه را
            مشاهده کنید.
          </p>
        </div>

        <Link
          href="/admin/buildings"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-medium text-white transition-opacity hover:opacity-90"
        >
          <Plus size={18} />
          افزودن ساختمان یا اتاق
        </Link>
      </section>

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {dashboardStats.map((stat) => (
          <DashboardStatCard
            key={stat.title}
            stat={stat}
          />
        ))}
      </section>

      {/* Occupancy and quick actions */}
      <section className="grid grid-cols-1 gap-5 xl:grid-cols-[1.5fr_1fr]">
        <OccupancyOverview />
        <QuickActions />
      </section>

      {/* Recent activities */}
      <RecentActivities />
    </div>
  );
}
