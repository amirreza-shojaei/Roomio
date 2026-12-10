"use client";

import { useState } from "react";
import { User, DoorOpen, Star, ChevronDown, ChevronUp } from "lucide-react";
import type { ReceivedReview } from "../types/types";
import { toPersianNumber } from "../../rooms/utils/room.utils";

export function ReviewsReceived({ reviews }: { reviews: ReceivedReview[] }) {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? reviews : reviews.slice(0, 2);

  return (
    <section className="mt-[23px]">
      <div className="mb-[13px] flex items-end justify-between gap-3.5">
        <div>
          <h2 className="mb-[3px] text-[15px]">نظرها و تجربه‌ها</h2>
          <p className="m-0 text-[9px] text-[var(--muted)]">
            بازخوردهای مرتبط با شما و اتاق
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 max-[720px]:grid-cols-1">
        {visible.map((r) => (
          <article
            key={r.id}
            className="rounded-[13px] border border-[var(--border)] bg-[var(--surface)] p-[17px] shadow-[var(--shadow)]"
          >
            <div className="flex items-center gap-[9px]">
              <span className="grid h-[33px] w-[33px] place-items-center rounded-[9px] bg-[var(--primary-soft)] text-[var(--primary)]">
                {r.type === "about-me" ? (
                  <User size={16} />
                ) : (
                  <DoorOpen size={16} />
                )}
              </span>
              <div className="flex-1">
                <strong className="block text-[9px]">{r.title}</strong>
                <small className="mt-0.5 block text-[7px] text-[var(--muted)]">
                  {r.subtitle}
                </small>
              </div>
              <b className="flex items-center gap-[3px] text-[10px] text-[#b18e48]">
                {toPersianNumber(r.rating)}{" "}
                <Star size={13} className="fill-current" />
              </b>
            </div>
            <blockquote className="my-[13px] rounded-[9px] bg-[var(--surface-2)] p-[11px] text-[9px] leading-[2] text-[var(--text-2)]">
              {r.text}
            </blockquote>
            <div className="flex items-center gap-2">
              <img
                src={r.authorPhoto}
                alt={r.author}
                className="h-[31px] w-[31px] rounded-[9px] object-cover"
              />
              <span>
                <strong className="block text-[8px]">{r.author}</strong>
                <small className="mt-0.5 block text-[7px] text-[var(--muted)]">
                  {r.authorNote}
                </small>
              </span>
            </div>
          </article>
        ))}
      </div>

      {reviews.length > 2 && (
        <div className="mt-4 flex justify-center">
          <button
            onClick={() => setShowAll((v) => !v)}
            className="flex items-center gap-1.5 rounded-[9px] border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[8px] text-[var(--primary)] hover:bg-[var(--primary-soft)]"
          >
            {showAll ? (
              <>
                <ChevronUp size={14} /> نمایش کمتر
              </>
            ) : (
              <>
                <ChevronDown size={14} /> مشاهده بیشتر ({reviews.length - 2} نظر
                دیگر)
              </>
            )}
          </button>
        </div>
      )}
    </section>
  );
}
