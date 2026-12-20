
"use client";

import { useState } from "react";
import { X, Save } from "lucide-react";

import type {
  AdminProfile,
  AdminProfileUpdate,
} from "../types/adminProfile.types";

interface Props {
  profile: AdminProfile;
  onClose: () => void;
  onSave: (values: AdminProfileUpdate) => void;
}

export default function EditAdminProfileDialog({
  profile,
  onClose,
  onSave,
}: Props) {
  const [form, setForm] = useState<AdminProfileUpdate>({
    firstName: profile.firstName,
    lastName: profile.lastName,
    phone: profile.phone,
    position: profile.position,
  });

  const [error, setError] = useState("");

  function updateField(
    field: keyof AdminProfileUpdate,
    value: string,
  ) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (
      !form.firstName.trim() ||
      !form.lastName.trim() ||
      !form.phone.trim() ||
      !form.position.trim()
    ) {
      setError("لطفاً تمام فیلدهای ضروری را تکمیل کنید.");
      return;
    }

    if (!/^09\d{9}$/.test(form.phone.trim())) {
      setError("شماره تماس معتبر نیست.");
      return;
    }

    onSave({
      ...form,
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      phone: form.phone.trim(),
      position: form.position.trim(),
    });
  }

  const inputClass =
    "mt-2 h-11 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-primary";

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg rounded-2xl border border-border bg-card shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-border p-5">
          <div>
            <h2 className="font-bold text-foreground">
              ویرایش اطلاعات شخصی
            </h2>

            <p className="mt-1 text-xs text-muted-foreground">
              اطلاعات حساب مدیر را ویرایش کنید.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="بستن"
            className="rounded-lg p-2 text-muted-foreground hover:bg-card-secondary"
          >
            <X size={19} />
          </button>
        </div>

        <div className="grid gap-4 p-5 sm:grid-cols-2">
          <label className="text-xs font-medium text-foreground">
            نام
            <input
              value={form.firstName}
              onChange={(event) =>
                updateField("firstName", event.target.value)
              }
              className={inputClass}
            />
          </label>

          <label className="text-xs font-medium text-foreground">
            نام خانوادگی
            <input
              value={form.lastName}
              onChange={(event) =>
                updateField("lastName", event.target.value)
              }
              className={inputClass}
            />
          </label>

          <label className="text-xs font-medium text-foreground sm:col-span-2">
            شماره تماس
            <input
              type="tel"
              dir="ltr"
              value={form.phone}
              onChange={(event) =>
                updateField("phone", event.target.value)
              }
              className={inputClass}
            />
          </label>

          <label className="text-xs font-medium text-foreground sm:col-span-2">
            سمت سازمانی
            <input
              value={form.position}
              onChange={(event) =>
                updateField("position", event.target.value)
              }
              className={inputClass}
            />
          </label>

          {error && (
            <p className="text-xs text-red-500 sm:col-span-2">
              {error}
            </p>
          )}
        </div>

        <div className="flex justify-end gap-2 border-t border-border p-5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-border px-4 py-2.5 text-xs font-medium text-foreground hover:bg-card-secondary"
          >
            انصراف
          </button>

          <button
            type="submit"
            className="flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-xs font-semibold text-white"
          >
            <Save size={16} />
            ذخیره تغییرات
          </button>
        </div>
      </form>
    </div>
  );
}
