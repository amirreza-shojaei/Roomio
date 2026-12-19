import { Bed as BedIcon, Check } from "lucide-react";
import type { Bed } from "../types/types";
import { toPersianNumber } from "../../utils/room.utils";

export function BedConfirm({
  bed,
  selectedId,
  bunk,
  reserved,
  onConfirm,
}: {
  bed: Bed;
  selectedId: number;
  bunk: boolean;
  reserved: boolean;
  onClose: () => void;
  onConfirm: () => void;
}) {
  return (
    <>
      <span className="mx-auto mt-2.5 mb-4.75 grid h-17 w-17 place-items-center rounded-[19px] bg-(--primary-soft) text-primary">
        <BedIcon size={30} />
      </span>
      <h2 id="room-dialog-title" className="my-1.5 text-[20px]">
        این‌جا، شروع تجربه جدید توست
      </h2>
      <p className="mb-5 text-[11px] text-(--text-2)">
        تأیید درخواست تخت شماره {toPersianNumber(selectedId)}، اتاق ۲۰۴
      </p>

      <div className="grid gap-2 rounded-[10px] bg-(--surface-2) p-4 text-[11px] text-(--text-2)">
        <span>ساختمان شماره ۲ · طبقه دوم</span>
        <span>
          تخت {bunk ? (selectedId % 2 ? "دوطبقه، پایین" : "دوطبقه، بالا") : "یک‌نفره"}
        </span>
      </div>

      <p className="my-4.5 text-[10px] leading-loose text-(--muted)">
        این یک پیش‌نمایش است؛ درخواست فقط در همین جلسه نمایش داده می‌شود و برای مدیریت ارسال نمی‌شود.
      </p>

      <button
        onClick={onConfirm}
        className="flex w-full items-center justify-center gap-2 rounded-[10px] bg-primary py-3 text-[11px] text-white"
      >
        {reserved ? "قبلاً ثبت شده" : "تأیید انتخاب در پیش‌نمایش"}
        <Check size={17} />
      </button>
    </>
  );
}