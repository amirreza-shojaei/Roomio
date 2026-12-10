"use client";

import { User, MessageCircle, Star } from "lucide-react";
import type { Roommate, CurrentDialog } from "../types/types";
import { toPersianNumber } from "../../rooms/utils/room.utils";

export function RoommateCard({
  roommate,
  open,
}: {
  roommate: Roommate;
  open: (dialog: CurrentDialog) => void;
}) {
  return (
    <article className="relative rounded-[13px] border border-[var(--border)] bg-[var(--surface)] p-[15px] shadow-[var(--shadow)]">
      <div className="flex items-center gap-2.5">
        <div className="relative">
          <img
            src={roommate.photo}
            alt={roommate.name}
            className="h-[45px] w-[45px] rounded-[12px] object-cover"
          />
          <i
            className={`absolute -left-px bottom-px h-[9px] w-[9px] rounded-full border-2 border-[var(--surface)] ${
              roommate.online
                ? "bg-[var(--success)]"
                : "bg-[var(--neutral,#94a3a0)]"
            }`}
          />
        </div>
        <div>
          <h3 className="mb-[3px] text-[11px]">{roommate.name}</h3>
          <p className="mb-[3px] text-[8px] text-[var(--text-2)]">
            {roommate.major} · {roommate.year}
          </p>
          <span className="text-[7px] text-[var(--muted)]">
            {roommate.bed} ·{" "}
            {roommate.online ? "آنلاین" : "آخرین بازدید ۲ ساعت پیش"}
          </span>
        </div>
      </div>

      <div className="absolute left-[15px] top-[15px] text-left">
        <b className="block text-[15px] text-[var(--primary)]">
          {toPersianNumber(roommate.compatibility)}٪
        </b>
        <span className="block text-[7px] text-[var(--muted)]">هماهنگی</span>
      </div>

      <div className="my-[13px] flex flex-wrap gap-[5px]">
        {roommate.traits.map((t) => (
          <span
            key={t}
            className="rounded-[6px] bg-[var(--surface-2)] px-[7px] py-1 text-[7px] text-[var(--text-2)]"
          >
            {t}
          </span>
        ))}
      </div>

      <div className="flex gap-[5px] border-t border-[var(--border)] pt-[11px]">
        <button
          onClick={() => open({ type: "profile", roommate })}
          className="flex min-h-[29px] flex-1 items-center justify-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-1 text-[7px] text-[var(--text-2)] hover:border-[var(--primary)] hover:bg-[var(--primary-soft)] hover:text-[var(--primary)]"
        >
          <User size={15} /> مشاهده پروفایل
        </button>
        <button
          onClick={() => open({ type: "roommate-reviews", roommate })}
          className="flex min-h-[29px] flex-1 items-center justify-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-1 text-[7px] text-[var(--text-2)] hover:border-[var(--primary)] hover:bg-[var(--primary-soft)] hover:text-[var(--primary)]"
        >
          <MessageCircle size={15} /> نظرات
        </button>
        <button
          onClick={() => open({ type: "rate-roommate", roommate })}
          className="flex min-h-[29px] flex-1 items-center justify-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-1 text-[7px] text-[var(--text-2)] hover:border-[var(--primary)] hover:bg-[var(--primary-soft)] hover:text-[var(--primary)]"
        >
          <Star size={15} /> ثبت نظر
        </button>
      </div>
    </article>
  );
}
