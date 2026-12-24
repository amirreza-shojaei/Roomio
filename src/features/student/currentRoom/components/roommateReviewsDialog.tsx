"use client";

import { Star, MessageCircle } from "lucide-react";
import type { Roommate, RoommateReview } from "../types/types";
import { toPersianNumber } from "../../rooms/utils/room.utils";

export function RoommateReviewsDialog({
  roommate,
  reviews,
}: {
  roommate: Roommate;
  reviews: RoommateReview[];
}) {
  return (
    <>
      <div className="mb-4 flex items-center gap-2.5">
        <img
          src={roommate.photo}
          alt={roommate.name}
          className="h-[48px] w-[48px] rounded-[12px] object-cover"
        />
        <div className="flex-1">
          <h2 id="room-dialog-title" className="m-0 text-[15px]">
            نظرات درباره {roommate.name}
          </h2>
          <p className="m-0 text-[8px] text-[var(--muted)]">
            {roommate.major} · {roommate.bed}
          </p>
        </div>
        <span className="flex items-center gap-1 rounded-md bg-[color-mix(in_srgb,#c9a65c_14%,transparent)] px-2 py-1 text-[10px] font-bold text-[#b18e48]">
          {toPersianNumber(roommate.reviewScore)}{" "}
          <Star size={12} className="fill-current" />
        </span>
      </div>

      {reviews.length === 0 ? (
        <div className="grid place-items-center gap-2 rounded-[12px] bg-[var(--surface-2)] p-6 text-center">
          <MessageCircle size={28} className="text-[var(--muted)]" />
          <p className="m-0 text-[10px] text-[var(--muted)]">
            هنوز نظری درباره این هم‌اتاقی ثبت نشده است.
          </p>
        </div>
      ) : (
        <div className="grid gap-2.5">
          {reviews.map((r) => (
            <article
              key={r.id}
              className="rounded-[12px] border border-[var(--border)] bg-[var(--surface)] p-3"
            >
              <div className="mb-2 flex items-center gap-2">
                <img
                  src={r.authorPhoto}
                  alt={r.author}
                  className="h-7 w-7 rounded-[8px] object-cover"
                />
                <div className="flex-1">
                  <strong className="block text-[9px]">{r.author}</strong>
                  <small className="text-[7px] text-[var(--muted)]">
                    {r.date}
                  </small>
                </div>
                <span className="flex items-center gap-0.5 text-[9px] font-bold text-[#b18e48]">
                  {toPersianNumber(r.rating)}{" "}
                  <Star size={11} className="fill-current" />
                </span>
              </div>
              <p className="m-0 rounded-[8px] bg-[var(--surface-2)] p-2.5 text-[9px] leading-[2] text-[var(--text-2)]">
                {r.text}
              </p>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
