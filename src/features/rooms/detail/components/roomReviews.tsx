import { Star, ArrowLeft } from "lucide-react";
import type { RoomDetailTab } from "../types/types";
import { reviews } from "../data/reviews";
import { roomMeta } from "../data/roomMeta";
import { toPersianNumber } from "../../utils/room.utils";

export function RoomReviews({
  tab,
  setTab,
}: {
  tab: RoomDetailTab;
  setTab: (t: RoomDetailTab) => void;
}) {
  const showAll = tab === "reviews";
  return (
    <section className="rounded-[13px] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--shadow)]">
      <div className="flex items-center justify-between">
        <h2 className="m-0 text-[13px]">تجربه ساکنین</h2>
        <span className="text-[8px] text-[var(--muted)]">{toPersianNumber(roomMeta.ratingCount)} نظر</span>
      </div>

      <div className="my-[17px] flex items-center gap-[15px] border-b border-[var(--border)] pb-4">
        <strong className="text-[30px] leading-none text-[var(--navy,#223e48)] dark:text-[var(--navy,#dbe9e5)]">
          {toPersianNumber(roomMeta.rating)}
          <small className="mr-1 text-[12px] font-normal text-[var(--muted)]">/۵</small>
        </strong>
        <div>
          <span className="text-[17px] tracking-[2px] text-[#c3a064]">★★★★★</span>
          <p className="mb-0 mt-1 text-[8px] text-[var(--muted)]">
            یک اتاق دوست‌داشتنی، از نگاه دانشجوها
          </p>
        </div>
      </div>

      {reviews.slice(0, 1).map((r) => (
        <div key={r.id} className="flex items-start gap-[9px]">
          <img src={r.avatar} alt={r.name} className="h-[30px] w-[30px] rounded-full object-cover" />
          <div className="flex-1">
            <strong className="block text-[9px]">
              {r.name} <span className="mr-1.5 text-[7px] font-normal text-[var(--muted)]">{r.role}</span>
            </strong>
            <p className="my-2 text-[9px] leading-[2] text-[var(--text-2)]">{r.text}</p>
            <small className="flex items-center justify-between text-[7px] text-[var(--muted)]">
              {r.date} <b className="text-[9px] text-[#b99a64]">{toPersianNumber(r.rating)} ★</b>
            </small>
          </div>
        </div>
      ))}

      <button
        onClick={() => setTab(showAll ? "overview" : "reviews")}
        className="mt-4 flex w-full items-center justify-center gap-[7px] border-0 border-t border-[var(--border)] bg-transparent pt-[15px] text-[9px] text-[var(--primary)]"
      >
        {showAll ? "بستن نظرات بیشتر" : "مشاهده همه نظرات"}
        <ArrowLeft size={15} />
      </button>

      {showAll &&
        reviews.slice(1).map((r) => (
          <div key={r.id} className="mt-4 rounded-[10px] bg-[var(--surface-2)] p-3 text-[10px]">
            <strong>
              {r.name} · {toPersianNumber(r.rating)} از ۵
            </strong>
            <p className="mt-1.5 text-[9px] leading-[1.9] text-[var(--text-2)]">{r.text}</p>
          </div>
        ))}
    </section>
  );
}