
"use client";

import {  ArrowLeft } from "lucide-react";

import type {
  RoomReview,
  RoomReviewStats,
} from "../types/types";

import type { RoomDetailTab } from "../types/types";
import { toPersianNumber } from "../../utils/room.utils";
import Image from "next/image";

export function RoomReviews({
  tab,
  setTab,
  reviews,
  reviewStats,
}: {
  tab: RoomDetailTab;
  setTab: (tab: RoomDetailTab) => void;
  reviews: RoomReview[];
  reviewStats: RoomReviewStats | null;
}) {
const showAll = tab === "reviews";

  const averageRating = reviewStats?.averageRating ?? 0;
  const totalReviews = reviewStats?.totalReviews ?? reviews.length;

  const visibleReviews = showAll ? reviews : reviews.slice(0, 1);

  const formatDate = (value: string) => {
    const date = new Date(value);

    return Number.isNaN(date.getTime())
      ? "-"
      : date.toLocaleDateString("fa-IR");
  };

  return (
    <section className="rounded-[13px] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--shadow)]">
      <div className="flex items-center justify-between">
        <h2 className="m-0 text-[13px]">تجربه ساکنین</h2>

        <span className="text-[8px] text-[var(--muted)]">
          {toPersianNumber(totalReviews)} نظر
        </span>
      </div>

      <div className="my-[17px] flex items-center gap-[15px] border-b border-[var(--border)] pb-4">
        <strong className="text-[30px] leading-none text-[var(--navy,#223e48)] dark:text-[var(--navy,#dbe9e5)]">
          {toPersianNumber(averageRating.toFixed(1))}
          <small className="mr-1 text-[12px] font-normal text-[var(--muted)]">
            /۵
          </small>
        </strong>

        <div>
          <span className="text-[17px] tracking-[2px] text-[#c3a064]">
            ★★★★★
          </span>

          <p className="mb-0 mt-1 text-[8px] text-[var(--muted)]">
            میانگین امتیاز ثبت‌شده
          </p>
        </div>
      </div>

      {visibleReviews.length > 0 ? (
        <div className="space-y-4">
          {visibleReviews.map((review) => (
            <div key={review.id} className="flex items-start gap-[9px]">
              {review.author.avatarUrl ? (
                <Image
                  src={review.author.avatarUrl}
                  alt={review.author.fullName}
                  className="h-[30px] w-[30px] rounded-full object-cover"
                />
              ) : (
                <span className="grid h-[30px] w-[30px] shrink-0 place-items-center rounded-full bg-[var(--primary-soft)] text-[10px] text-primary">
                  {review.author.fullName?.charAt(0) ?? "؟"}
                </span>
              )}

              <div className="flex-1">
                <strong className="block text-[9px]">
                  {review.author.fullName}
                </strong>

                <p className="my-2 text-[9px] leading-[2] text-[var(--text-2)]">
                  {review.comment || "متنی برای این نظر ثبت نشده است."}
                </p>

                <small className="flex items-center justify-between text-[7px] text-[var(--muted)]">
                  {formatDate(review.createdAt)}

                  <b className="text-[9px] text-[#b99a64]">
                    {toPersianNumber(review.rating)} ★
                  </b>
                </small>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="py-5 text-center text-[9px] text-[var(--muted)]">
          هنوز نظری برای این اتاق ثبت نشده است.
        </p>
      )}

      {reviews.length > 1 && (
        <button
          type="button"
          onClick={() => setTab(showAll ? "overview" : "reviews")}
          className="mt-4 flex w-full items-center justify-center gap-[7px] border-0 border-t border-[var(--border)] bg-transparent pt-[15px] text-[9px] text-[var(--primary)]"
        >
          {showAll ? "بستن نظرات بیشتر" : "مشاهده همه نظرات"}
          <ArrowLeft size={15} />
        </button>
      )}
    </section>
  );
}
