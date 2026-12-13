"use client";

import { useState } from "react";
import { ArrowLeftRight, BedDouble, Send, X } from "lucide-react";

import type { Bed } from "../types/types";

interface Props {
  open: boolean;
  bed: Bed | null;
  roomNumber: string;
  building: string;
  onClose: () => void;
  onSubmit: (description: string) => void;
}

export function NewTransferRequestDialog({
  open,
  bed,
  roomNumber,
  building,
  onClose,
  onSubmit,
}: Props) {
  const [description, setDescription] = useState("");

  if (!open || !bed) return null;

  const handleSubmit = () => {
    const value = description.trim();

    if (!value) return;

    onSubmit(value);
    setDescription("");
  };

  return (
    <div
      className="fixed inset-0 z-[130] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="transfer-dialog-title"
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-border bg-card shadow-2xl"
      >
        <header className="flex items-center justify-between border-b border-border p-5">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <ArrowLeftRight size={20} />
            </span>

            <div>
              <h2
                id="transfer-dialog-title"
                className="font-extrabold text-foreground"
              >
                ثبت درخواست جابه‌جایی
              </h2>

              <p className="mt-1 text-xs text-muted-foreground">
                اطلاعات درخواست خود را تکمیل کن.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="بستن"
            className="rounded-lg p-2 text-muted-foreground transition hover:bg-card-secondary"
          >
            <X size={19} />
          </button>
        </header>

        <div className="space-y-5 p-5">
          <div className="rounded-xl border border-border bg-card-secondary p-4">
            <div className="mb-3 flex items-center gap-2 text-xs font-bold text-muted-foreground">
              <BedDouble size={16} />
              تخت انتخاب‌شده
            </div>

            <p className="font-bold text-foreground">
              {building}، اتاق {roomNumber}
            </p>

            <p className="mt-2 text-sm text-muted-foreground">
              تخت شماره {bed.id}
            </p>

            <span
              className={`mt-3 inline-flex rounded-lg px-2.5 py-1 text-xs font-semibold ${
                bed.status === "available"
                  ? "bg-emerald-500/10 text-emerald-600"
                  : "bg-blue-500/10 text-blue-600"
              }`}
            >
              {bed.status === "available"
                ? "تخت خالی"
                : "تخت اشغال‌شده"}
            </span>
          </div>

          <div>
            <label
              htmlFor="transfer-description"
              className="mb-2 block text-sm font-bold text-foreground"
            >
              توضیحات درخواست
            </label>

            <textarea
              id="transfer-description"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="دلیل درخواست جابه‌جایی خود را بنویسید..."
              rows={4}
              maxLength={500}
              className="w-full resize-none rounded-xl border border-border bg-background p-3 text-sm leading-7 text-foreground outline-none transition placeholder:text-muted-foreground focus:border-primary"
            />

            <p className="mt-1 text-left text-xs text-muted-foreground">
              {description.length.toLocaleString("fa-IR")} / ۵۰۰
            </p>
          </div>

          <div className="rounded-xl bg-primary/5 p-3 text-xs leading-6 text-muted-foreground">
            {bed.status === "available"
              ? "درخواست شما مستقیماً برای بررسی به مدیریت خوابگاه ارسال می‌شود."
              : "ابتدا درخواست برای دانشجوی ساکن ارسال می‌شود و در صورت موافقت او، برای بررسی نهایی به مدیریت می‌رود."}
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-xl border border-border px-4 py-3 text-sm font-semibold text-muted-foreground transition hover:bg-card-secondary"
            >
              انصراف
            </button>

            <button
              type="button"
              disabled={!description.trim()}
              onClick={handleSubmit}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-bold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Send size={16} />
              ثبت درخواست
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}