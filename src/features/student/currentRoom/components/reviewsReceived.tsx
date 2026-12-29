"use client";

import { useState } from "react";
import {
  Star,
  User,
  DoorOpen,
  ChevronDown,
  ChevronUp,
  MessageCircle,
} from "lucide-react";
import type { ReceivedReview } from "../types/types";
import { toPersianNumber } from "../../rooms/utils/room.utils";

const PLACEHOLDER_AVATAR =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Crect fill='%23e8eef2' width='80' height='80'/%3E%3Ccircle cx='40' cy='32' r='14' fill='%23b0c0c8'/%3E%3Cellipse cx='40' cy='62' rx='22' ry='16' fill='%23b0c0c8'/%3E%3C/svg%3E";

export function ReviewsReceived({ reviews }: { reviews: ReceivedReview[] }) {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? reviews : reviews.slice(0, 2);

  return (
    <section className="mt-[22px]">
      <div className="mb-[13px]">
        <h2 className="mb-[3px] text-[15px]">نظرات دریافتی</h2>
        <p className="m-0 text-[9px] text-[var(--muted)]">
          بازخوردهایی که درباره شما یا اتاقتان ثبت و منتشر شده‌اند.
        </p>
      </div>

      {reviews.length === 0 ? (
        <div className="grid place-items-center gap-2 rounded-[13px] border border-[var(--border)] bg-[var(--surface)] p-8 text-center shadow-[var(--shadow)]">
          <MessageCircle size={28} className="text-[var(--muted)]" />
          <p className="m-0 text-[10px] text-[var(--muted)]">
            هنوز نظر منتشرشده‌ای برای نمایش وجود ندارد.
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3 max-[720px]:grid-cols-1">
            {visible.map((r) => (
              <article
                key={String(r.id)}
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
                    {r.subtitle ? (
                      <small className="mt-0.5 block text-[7px] text-[var(--muted)]">
                        {r.subtitle}
                      </small>
                    ) : null}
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
                    src={r.authorPhoto || PLACEHOLDER_AVATAR}
                    alt={r.author}
                    className="h-[31px] w-[31px] rounded-[9px] object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = PLACEHOLDER_AVATAR;
                    }}
                  />
                  <span>
                    <strong className="block text-[8px]">{r.author}</strong>
                    {r.authorNote ? (
                      <small className="mt-0.5 block text-[7px] text-[var(--muted)]">
                        {r.authorNote}
                      </small>
                    ) : null}
                  </span>
                </div>
              </article>
            ))}
          </div>

          {reviews.length > 2 && (
            <div className="mt-4 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAll((v) => !v)}
                className="flex items-center gap-1.5 rounded-[9px] border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[8px] text-[var(--primary)] hover:bg-[var(--primary-soft)]"
              >
                {showAll ? (
                  <>
                    <ChevronUp size={14} /> نمایش کمتر
                  </>
                ) : (
                  <>
                    <ChevronDown size={14} /> مشاهده بیشتر (
                    {toPersianNumber(reviews.length - 2)} نظر دیگر)
                  </>
                )}
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
