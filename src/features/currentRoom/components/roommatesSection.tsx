"use client";

import { MessageCircle } from "lucide-react";
import type { CurrentDialog, Roommate } from "../types/types";
import { RoommateCard } from "./roommateCard";

export function RoommatesSection({
  roommates,
  open,
}: {
  roommates: Roommate[];
  open: (dialog: CurrentDialog) => void;
}) {
  return (
    <section className="mt-[23px]">
      <div className="mb-[13px] flex items-end justify-between gap-3.5 max-[500px]:flex-col max-[500px]:items-start">
        <div>
          <h2 className="mb-[3px] text-[15px]">هم‌اتاقی‌های فعلی</h2>
          <p className="m-0 text-[9px] text-[var(--muted)]">
            افرادی که اکنون این اتاق را با شما به اشتراک می‌گذارند.
          </p>
        </div>
        <button className="flex h-[33px] items-center gap-[5px] rounded-[9px] border border-[var(--border)] bg-[var(--surface)] px-2.5 text-[8px] text-[var(--primary)]">
          <MessageCircle size={16} /> ورود به گفتگوی اتاق
        </button>
      </div>
      <div className="grid grid-cols-3 gap-3 max-[1120px]:grid-cols-2 max-[720px]:grid-cols-1">
        {roommates.map((r) => (
          <RoommateCard key={r.id} roommate={r} open={open} />
        ))}
      </div>
    </section>
  );
}