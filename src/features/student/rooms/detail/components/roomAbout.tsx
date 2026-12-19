import { CheckCircle2, Eye, Wifi, Snowflake, Armchair, DoorClosed, Sun, BookOpen, type LucideIcon } from "lucide-react";
import type { RoomDetailTab } from "../types/types";
import { amenities, pros, cons } from "../data/amenities";

const iconMap: Record<string, LucideIcon> = {
  Wifi, Snowflake, Armchair, DoorClosed, Sun, BookOpen,
};

export function RoomAbout({
  tab,
  setTab,
}: {
  tab: RoomDetailTab;
  setTab: (t: RoomDetailTab) => void;
}) {
  return (
    <section className="rounded-[13px] border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow)]">
      <div className="flex gap-6 border-b border-[var(--border)] px-[22px] max-[580px]:gap-[21px] max-[580px]:px-[15px]">
        {[
          ["overview", "درباره اتاق"],
          ["facilities", "امکانات و تجهیزات"],
          ["rules", "قوانین اقامت"],
        ].map(([id, label]) => (
          <button
            key={id}
            onClick={() => setTab(id as RoomDetailTab)}
            className={`relative border-0 bg-transparent py-[17px] text-[10px] max-[580px]:text-[9px] ${
              tab === id
                ? "font-semibold text-[var(--primary)] after:absolute after:bottom-[-1px] after:left-0 after:right-0 after:h-0.5 after:rounded-sm after:bg-[var(--primary)]"
                : "text-[var(--muted)]"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "rules" ? (
        <div className="p-[20px_22px] max-[580px]:p-[18px_16px]">
          <h3 className="mb-2.5 text-[12px]">آرامش این‌جا، مسئولیت همه ماست</h3>
          <p className="m-0 text-[9px] leading-[2] text-[var(--text-2)]">
            ساعت سکوت از ۲۳ تا ۷ صبح است. پذیرش مهمان با هماهنگی هم‌اتاقی‌ها و مدیریت انجام می‌شود.
            استعمال دخانیات در فضای اتاق ممنوع است.
          </p>
        </div>
      ) : (
        <div className="p-[20px_22px] max-[580px]:p-[18px_16px]">
          <h3 className="mb-2.5 text-[12px]">
            {tab === "overview" ? "یک فضای روشن برای زندگی و یادگیری" : "همه‌چیز برای یک اقامت راحت"}
          </h3>
          {tab === "overview" && (
            <p className="m-0 text-[9px] leading-[2] text-[var(--text-2)]">
              اتاقی دلباز در ضلع جنوبی ساختمان، با نور طبیعی دلنشین و چیدمانی کاربردی. فضایی برای
              تمرکز، استراحت و ساختن خاطرات خوب دانشجویی.
            </p>
          )}
          <div className="my-[23px] grid grid-cols-3 gap-x-2.5 gap-y-[18px] max-[1020px]:grid-cols-3 max-[580px]:grid-cols-2">
            {amenities.map(({ icon, label }) => {
              const Icon = iconMap[icon] ?? Wifi;
              return (
                <span key={label} className="flex items-center gap-[7px] text-[9px] text-[var(--text-2)]">
                  <Icon size={18} className="text-[#699488]" />
                  {label}
                </span>
              );
            })}
          </div>

          <div className="grid grid-cols-2 gap-4 border-t border-[var(--border)] pt-3.5 max-[580px]:grid-cols-1 max-[580px]:gap-3">
            <div>
              <h4 className="mb-1.5 flex items-center gap-1 text-[9px] font-semibold text-[var(--text-2)]">
                <CheckCircle2 size={15} className="text-[#73a38b]" /> نقاط قوت
              </h4>
              <p className="m-0 text-[8px] leading-[1.8] text-[var(--muted)]">{pros}</p>
            </div>
            <div>
              <h4 className="mb-1.5 flex items-center gap-1 text-[9px] font-semibold text-[var(--text-2)]">
                <Eye size={15} className="text-[#bb9f77]" /> خوب است بدانید
              </h4>
              <p className="m-0 text-[8px] leading-[1.8] text-[var(--muted)]">{cons}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}