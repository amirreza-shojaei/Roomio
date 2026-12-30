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
import Image from "next/image";

const PLACEHOLDER_AVATAR =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Crect fill='%23e8eef2' width='80' height='80'/%3E%3Ccircle cx='40' cy='32' r='14' fill='%23b0c0c8'/%3E%3Cellipse cx='40' cy='62' rx='22' ry='16' fill='%23b0c0c8'/%3E%3C/svg%3E";

export function ReviewsReceived({ reviews }: { reviews: ReceivedReview[] }) {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? reviews : reviews.slice(0, 2);

  return (
    <section className="mt-5.5">
      <div className="mb-3.25">
        <h2 className="mb-0.75 text-[15px]">نظرات دریافتی</h2>
        <p className="m-0 text-[9px] text-(--muted)">
          بازخوردهایی که درباره شما یا اتاقتان ثبت و منتشر شده‌اند.
        </p>
      </div>

      {reviews.length === 0 ? (
        <div className="grid place-items-center gap-2 rounded-[13px] border border-border bg-card p-8 text-center shadow-(--shadow)">
          <MessageCircle size={28} className="text-(--muted)" />
          <p className="m-0 text-[10px] text-(--muted)">
            هنوز نظر منتشرشده‌ای برای نمایش وجود ندارد.
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3 max-[720px]:grid-cols-1">
            {visible.map((r) => (
              <article
                key={String(r.id)}
                className="rounded-[13px] border border-border bg-card p-4.24 shadow-(--shadow)"
              >
                <div className="flex items-center gap-2.25">
                  <span className="grid h-8.25 w-8.25place-items-center rounded-[9px] bg-(--primary-soft) text-primary">
                    {r.type === "about-me" ? (
                      <User size={16} />
                    ) : (
                      <DoorOpen size={16} />
                    )}
                  </span>
                  <div className="flex-1">
                    <strong className="block text-[9px]">{r.title}</strong>
                    {r.subtitle ? (
                      <small className="mt-0.5 block text-[7px] text-(--muted)">
                        {r.subtitle}
                      </small>
                    ) : null}
                  </div>
                  <b className="flex items-center gap-0.75 text-[10px] text-[#b18e48]">
                    {toPersianNumber(r.rating)}{" "}
                    <Star size={13} className="fill-current" />
                  </b>
                </div>
                <blockquote className="my-3.25 rounded-[9px] bg-(--surface-2) p-2.75 text-[9px] leading-loose text-(--text-2)">
                  {r.text}
                </blockquote>
                <div className="flex items-center gap-2">
                  <Image
                    src={r.authorPhoto || PLACEHOLDER_AVATAR}
                    alt={r.author}
                    className="h-7.75 w-7.75 rounded-[9px] object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = PLACEHOLDER_AVATAR;
                    }}
                  />
                  <span>
                    <strong className="block text-[8px]">{r.author}</strong>
                    {r.authorNote ? (
                      <small className="mt-0.5 block text-[7px] text-(--muted)">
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
                className="flex items-center gap-1.5 rounded-[9px] border border-border bg-card px-3 py-2 text-[8px] text-primary) hover:bg-(--primary-soft)"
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
