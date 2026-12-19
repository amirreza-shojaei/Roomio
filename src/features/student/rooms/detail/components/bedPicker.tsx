
import {
  Bed as BedIcon,
  Check,
  Eye,
  ArrowLeft,
  ArrowLeftRight,
} from "lucide-react";

import type { Bed, Configuration } from "../types/types";
import { toPersianNumber } from "../../utils/room.utils";

function BedOption({
  bed,
  isSelected,
  bunk,
  isReserved,
  disabled,
  onClick,
}: {
  bed: Bed;
  isSelected: boolean;
  bunk: boolean;
  isReserved: boolean;
  disabled?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      style={{ "--bed-color": bed.color } as React.CSSProperties}
      className={`flex items-center gap-2.5 rounded-[11px] border bg-card p-2.5 text-right text-(--text) transition hover:border-(--bed-color) hover:bg-(--surface-2) disabled:cursor-not-allowed disabled:opacity-50 max-[580px]:gap-1.75 max-[580px]:p-[9px_7px] ${
        isSelected
          ? "border-[#75a78d] bg-[color-mix(in_srgb,#9ac6ab_10%,var(--surface))] shadow-[0_0_0_1px_#75a78d12]"
          : "border-border"
      }`}
    >
      <span
        className="grid h-[37px] w-[37px] shrink-0 place-items-center rounded-[9px] max-[580px]:h-[29px] max-[580px]:w-[29px] max-[580px]:rounded-[7px]"
        style={{
          background: `color-mix(in srgb, ${bed.color} 16%, var(--surface))`,
          color: bed.color,
        }}
      >
        {bed.photo ? (
          <img
            src={bed.photo}
            alt={bed.name}
            className="h-full w-full rounded-[9px] object-cover"
          />
        ) : (
          <BedIcon
            size={22}
            className="max-[580px]:h-[18px] max-[580px]:w-[18px]"
          />
        )}
      </span>

      <div className="flex-1">
        <strong className="mb-[3px] block text-[10px] max-[580px]:text-[8px]">
          تخت شماره {toPersianNumber(bed.id)}{" "}
          {bunk && (
            <small className="text-[7px] font-normal">
              · {bed.id % 2 === 0 ? "طبقه بالا" : "طبقه پایین"}
            </small>
          )}
        </strong>

        <span
          className={`block text-[8px] max-[580px]:text-[7px] ${
            isSelected ? "text-[#4d8f71]" : "text-(--muted)"
          }`}
        >
          {isReserved
            ? "درخواست شما ثبت شد"
            : bed.status === "occupied"
              ? bed.name
              : bed.label}
        </span>
      </div>

      <span
        className={`grid h-4 w-4 shrink-0 place-items-center rounded-full border max-[580px]:h-[13px] max-[580px]:w-[13px] ${
          isSelected
            ? "border-[#568e75] bg-[#568e75] text-white"
            : "border-border text-white"
        }`}
      >
        {isSelected && <Check size={12} />}
      </span>
    </button>
  );
}

export function BedPicker({
  config,
  beds,
  selected,
  onSelect,
  reserved,
  onConfirm,
  isTransferMode = false,
  onRequestTransfer,
}: {
  config: Configuration;
  beds: Bed[];
  selected: number;
  onSelect: (bed: Bed) => void;
  reserved: boolean;
  onConfirm: () => void;
  isTransferMode?: boolean;
  onRequestTransfer?: () => void;
}) {
  const selectedBed = beds.find((b) => b.id === selected) ?? beds[0];

  const availableCount = beds.filter(
    (b) => b.status === "available",
  ).length;

  const isBedBlocked =
    selectedBed.status === "pending" ||
    selectedBed.status === "unavailable";

  const isActionDisabled = isTransferMode
    ? isBedBlocked
    : selectedBed.status !== "available" || reserved;

  return (
    <aside className="flex flex-col rounded-[13px] border border-border bg-card p-[21px_18px_14px] shadow-(--shadow) max-[1200px]:p-[17px_14px_13px] max-[1020px]:p-5">
      <div className="flex items-center gap-2.5">
        <span className="grid h-[39px] w-[39px] shrink-0 place-items-center rounded-[11px] bg-(--primary-soft) text-primary">
          <BedIcon size={21} />
        </span>

        <div>
          <h2 className="mb-1 text-[13px]">
            {isTransferMode
              ? "انتخاب تخت مقصد"
              : "تخت خودت رو انتخاب کن"}
          </h2>

          <p className="m-0 text-[8px] text-(--muted)">
            {isTransferMode
              ? "تخت موردنظر برای جابه‌جایی را انتخاب کن"
              : "یک شروع خوب، از یک انتخاب خوب"}
          </p>
        </div>
      </div>

      <div className="mb-2.5 mt-px flex items-center justify-between border-b border-border py-4 text-[9px] text-(--muted)">
        <span>
          ظرفیت اتاق{" "}
          <b className="mr-1.5 text-[10px] text-(--text)">
            {toPersianNumber(config.capacity)} نفر
          </b>
        </span>

        <span className="flex items-center gap-1 rounded-md bg-[#eef6ee] px-[7px] py-1 text-[8px] text-[#418969] dark:bg-[#1c3b30] dark:text-[#9bc4a9]">
          <i className="h-1 w-1 rounded-full bg-current" />
          {toPersianNumber(availableCount)} تخت آزاد
        </span>
      </div>

      <div className="grid max-h-[365px] gap-[9px] overflow-y-auto p-0.5 max-[1020px]:grid-cols-2 max-[580px]:gap-2">
        {beds.map((bed) => (
          <BedOption
            key={bed.id}
            bed={bed}
            isSelected={selected === bed.id}
            bunk={config.bunk}
            isReserved={reserved && selected === bed.id}
            disabled={
              isTransferMode &&
              (bed.status === "pending" ||
                bed.status === "unavailable")
            }
            onClick={() => onSelect(bed)}
          />
        ))}
      </div>

      <div className="my-[13px] mb-[15px] flex items-center gap-[7px] rounded-[9px] bg-(--surface-2) p-2.5 text-(--text-2)">
        {selectedBed.status === "available" ? (
          <Check size={16} className="shrink-0 text-primary" />
        ) : (
          <Eye size={16} className="shrink-0 text-primary" />
        )}

        <p className="m-0 text-[8px] leading-[1.9]">
          {isTransferMode
            ? selectedBed.status === "available"
              ? "این تخت خالی است و درخواست شما مستقیماً به مدیریت ارسال می‌شود."
              : selectedBed.status === "occupied"
                ? "درخواست شما ابتدا برای دانشجوی ساکن این تخت ارسال خواهد شد."
                : "این تخت در حال حاضر امکان دریافت درخواست جدید ندارد."
            : selectedBed.status === "available"
              ? "این تخت آزاد است و امکان ثبت درخواست آن وجود دارد."
              : selectedBed.status === "occupied"
                ? "برای آشنایی بیشتر، پروفایل ساکن را ببینید."
                : selectedBed.major}
        </p>
      </div>

      <button
        type="button"
        disabled={isActionDisabled}
        onClick={
          isTransferMode
            ? onRequestTransfer
            : onConfirm
        }
        className="mt-auto p-1 flex h-[42px] w-full items-center justify-center gap-2 rounded-[10px] bg-primary text-[11px] font-medium text-white disabled:cursor-not-allowed disabled:border disabled:border-border disabled:bg-(--surface-2) disabled:text-(--muted) disabled:shadow-none"
      >
        {isTransferMode ? (
          <>
            <ArrowLeftRight size={17} />
            ثبت درخواست جابه‌جایی
          </>
        ) : (
          <>
            <BedIcon size={18} />
            {reserved
              ? "درخواست ثبت شد"
              : `انتخاب تخت شماره ${toPersianNumber(selected)}`}
            <ArrowLeft size={17} className="mr-auto" />
          </>
        )}
      </button>

      <p className="mb-0 mt-[9px] text-center text-[7px] leading-[1.8] text-(--muted)">
        {isTransferMode
          ? "ثبت درخواست به معنی تأیید نهایی جابه‌جایی نیست."
          : "انتخاب نهایی پس از تأیید مدیریت خوابگاه انجام می‌شود."}
      </p>
    </aside>
  );
}
