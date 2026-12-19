import { useState } from "react";
import { User, Clock, Star, ArrowLeft } from "lucide-react";
import type { Bed } from "../types/types";
import { toPersianNumber } from "../../utils/room.utils";

export function StudentProfile({
  bed,
  selectedId,
  bunk,
}: {
  bed: Bed;
  selectedId: number;
  bunk: boolean;
   onClose?: () => void; 
}) {
  const [fullProfile, setFullProfile] = useState(false);

  if (bed.status !== "occupied") {
    return (
      <>
        <span className="mx-auto mt-2.5 mb-[19px] grid h-[68px] w-[68px] place-items-center rounded-[19px] bg-(--primary-soft) text-primary">
          <User size={30} />
        </span>
        <h2 id="room-dialog-title" className="mb-1.5 text-center text-[20px]">
          تخت شماره {toPersianNumber(selectedId)}
        </h2>
        <p className="mb-5 text-center text-[11px] text-(--text-2)">
          {bed.label} · اتاق ۲۰۴
        </p>
        <div className="my-[18px] grid gap-2 rounded-xl bg-(--surface-2) p-4 text-[11px] text-(--text-2)">
          <span>{bed.major}</span>
          <span>
            {bunk
              ? selectedId % 2
                ? "طبقه پایین تخت دوطبقه"
                : "طبقه بالای تخت دوطبقه"
              : "تخت یک‌نفره"}
          </span>
          <span>میز مطالعه و کمد شخصی</span>
        </div>
      </>
    );
  }

  return (
    <div className="mx-3 mb-2">
      <img
        src={bed.photo}
        alt={bed.name}
        className="mx-auto mt-1 mb-3.5 h-[83px] w-[83px] rounded-[24px] border-4 border-[var(--surface)] object-cover shadow-[0_0_0_1px_var(--border),0_8px_18px_#213f4712]"
      />
      <span className="block text-center text-[9px] text-[var(--muted)]">
        ساکن تخت شماره {toPersianNumber(selectedId)} · اتاق ۲۰۴
      </span>
      <h2 id="room-dialog-title" className="my-1.5 text-center text-[20px]">
        {bed.name}
      </h2>
      <p className="mb-5 text-center text-[11px] text-[var(--text-2)]">{bed.major} · کارشناسی</p>

      <div className="flex items-center justify-between rounded-[12px] border border-[var(--border)] bg-[var(--surface-2)] p-[13px] text-right">
        <span className="text-[11px]">
          هماهنگی سبک زندگی
          <small className="mt-1 block text-[8px] text-[var(--muted)]">نمونه نمایشی، نه ارزیابی واقعی</small>
        </span>
        <strong className="text-[24px] text-[var(--primary)]">۸۸٪</strong>
      </div>

      <div className="my-4 flex flex-wrap justify-center gap-1.5">
        {["منظم و مرتب", "اهل مطالعه", "خوش‌برخورد"].map((t) => (
          <span key={t} className="rounded-[7px] bg-[var(--primary-soft)] px-2.5 py-[5px] text-[9px] text-[var(--primary)]">
            {t}
          </span>
        ))}
      </div>

      <section className="mt-[18px] rounded-[12px] border border-[var(--border)] p-[15px] text-right">
        <h3 className="mb-2.5 flex items-center gap-1.5 text-[11px] text-[var(--text)]">
          <User size={15} className="text-[var(--primary)]" /> کمی درباره من
        </h3>
        <p className="m-0 mb-[18px] text-[10px] leading-[2] text-[var(--text-2)]">
          دانشجوی {bed.major} هستم؛ به فضای مشترک آرام، احترام متقابل و وقت‌گذرانی با هم‌اتاقی‌ها
          اهمیت می‌دهم.
        </p>

        <h3 className="mb-2.5 flex items-center gap-1.5 text-[11px] text-[var(--text)]">
          <Clock size={15} className="text-[var(--primary)]" /> سبک زندگی و عادت‌ها
        </h3>
        <dl className="m-0 mb-[18px]">
          {[
            ["برنامه خواب", "معمولی · ۲۳ تا ۷ صبح"],
            ["نظافت", "مرتب و حساس به تمیزی"],
            ["محیط مطالعه", "آرام و کم‌صدا"],
            ["ارتباط اجتماعی", "اجتماعی با حفظ حریم شخصی"],
          ].map(([dt, dd]) => (
            <div key={dt} className="flex justify-between gap-2 border-b border-[var(--border)] py-2 text-[9px]">
              <dt className="text-[var(--muted)]">{dt}</dt>
              <dd className="m-0 text-[var(--text-2)]">{dd}</dd>
            </div>
          ))}
        </dl>

        <h3 className="mb-2.5 flex items-center gap-1.5 text-[11px] text-[var(--text)]">
          <Star size={15} className="text-[var(--primary)]" /> علایق
        </h3>
        <div className="flex flex-wrap gap-1.5">
          {["کتاب و مطالعه", "کوهنوردی", "برنامه‌نویسی"].map((t) => (
            <span key={t} className="rounded-[7px] bg-[var(--primary-soft)] px-2.5 py-[5px] text-[9px] text-[var(--primary)]">
              {t}
            </span>
          ))}
        </div>
      </section>

      <div className="mt-[18px] rounded-[12px] bg-[var(--surface-2)] p-[15px] text-right">
        <h3 className="m-0 flex items-center justify-between text-[11px]">
          نظر هم‌اتاقی قبلی <span className="text-[10px] text-[#b2915c]">۵٫۰ ★</span>
        </h3>
        <p className="text-[11px] leading-[2] text-[var(--text-2)]">
          «هم‌اتاقی با ملاحظه و منظمیه. کنار هم تجربه خوبی از زندگی خوابگاهی داشتیم.»
        </p>
        <small className="text-[9px] text-[var(--muted)]">امیر حسینی · ترم گذشته</small>
      </div>

      {fullProfile && (
        <div className="px-[5px] pb-[15px] text-right text-[10px] leading-[2] text-[var(--text-2)]">
          <p>ورودی ۱۴۰۲ · شماره دانشجویی ۴۰۲۲۲۰۱۳۸</p>
          <p>برنامه خواب: معمولی · مطالعه در محیط آرام</p>
          <p>علایق: کتاب، کوهنوردی، برنامه‌نویسی</p>
        </div>
      )}

      <button
        onClick={() => setFullProfile(!fullProfile)}
        className="mt-3.5 flex w-full items-center justify-center gap-2 rounded-[10px] bg-[var(--primary)] py-3 text-[11px] text-white"
      >
        {fullProfile ? "نمایش خلاصه پروفایل" : "مشاهده پروفایل کامل"}
        <ArrowLeft size={16} />
      </button>
    </div>
  );
}