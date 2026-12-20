"use client";

import { useState } from "react";
import type { Student, StudentFormValues } from "../types/student.types";

interface Props {
  student: Student | null;
  onClose: () => void;
  onSubmit: (values: StudentFormValues) => void;
}

const inputClass =
  "h-11 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none transition focus:border-primary";

export default function StudentFormDialog({
  student,
  onClose,
  onSubmit,
}: Props) {
  const [form, setForm] = useState<StudentFormValues>({
    studentNumber: student?.studentNumber ?? "",
    nationalId :student?.nationalId ?? "",
    firstName: student?.firstName ?? "",
    lastName: student?.lastName ?? "",
    email: student?.email ?? "",
    phone: student?.phone ?? "",
    gender: student?.gender ?? "male",
    major: student?.major ?? "",
    degree: student?.degree ?? "کارشناسی",
    entryYear: student?.entryYear ?? 1405,
    status: student?.status ?? "active",
  });

  const [error, setError] = useState("");

  const handleChange = (
    field: keyof StudentFormValues,
    value: string | number,
  ) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (
      !form.firstName.trim() ||
      !form.lastName.trim() ||
      !form.studentNumber.trim() ||
      !form.email.trim() ||
      !form.phone.trim() ||
      !form.major.trim()
    ) {
      setError("لطفاً تمام فیلدهای ضروری را تکمیل کنید.");
      return;
    }

    if (!/^\d{8,12}$/.test(form.studentNumber)) {
      setError("شماره دانشجویی باید بین ۸ تا ۱۲ رقم باشد.");
      return;
    }

    if (!/^09\d{9}$/.test(form.phone)) {
      setError("شماره تماس معتبر نیست.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("ایمیل واردشده معتبر نیست.");
      return;
    }

    onSubmit(form);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        dir="rtl"
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border bg-card p-6"
      >
        <div className="mb-6">
          <h2 className="text-lg font-bold text-foreground">
            {student ? "ویرایش اطلاعات دانشجو" : "افزودن دانشجوی جدید"}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            اطلاعات موردنیاز دانشجو را وارد کنید.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="نام">
              <input
                className={inputClass}
                value={form.firstName}
                onChange={(e) => handleChange("firstName", e.target.value)}
                placeholder="نام دانشجو"
                required
              />
            </Field>

            <Field label="نام خانوادگی">
              <input
                className={inputClass}
                value={form.lastName}
                onChange={(e) => handleChange("lastName", e.target.value)}
                placeholder="نام خانوادگی"
                required
              />
            </Field>

            <Field label="شماره دانشجویی">
              <input
                className={inputClass}
                value={form.studentNumber}
                onChange={(e) => handleChange("studentNumber", e.target.value)}
                placeholder="مثلاً 40112345"
                required
                dir="ltr"
              />
            </Field>

            <Field label="کد ملی">
              <input
                className={inputClass}
                value={form.nationalId}
                onChange={(e) => handleChange("studentNumber", e.target.value)}
                placeholder="2981632184"
                required
                dir="ltr"
              />
            </Field>

            <Field label="شماره تماس">
              <input
                className={inputClass}
                value={form.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                placeholder="09123456789"
                required
                dir="ltr"
              />
            </Field>

            <Field label="ایمیل">
              <input
                type="email"
                className={inputClass}
                value={form.email}
                onChange={(e) => handleChange("email", e.target.value)}
                placeholder="student@example.com"
                required
                dir="ltr"
              />
            </Field>

            <Field label="جنسیت">
              <select
                className={inputClass}
                value={form.gender}
                onChange={(e) => handleChange("gender", e.target.value)}
              >
                <option value="male">مرد</option>
                <option value="female">زن</option>
              </select>
            </Field>

            <Field label="رشته تحصیلی">
              <input
                className={inputClass}
                value={form.major}
                onChange={(e) => handleChange("major", e.target.value)}
                placeholder="مثلاً مهندسی کامپیوتر"
                required
              />
            </Field>

            <Field label="مقطع تحصیلی">
              <select
                className={inputClass}
                value={form.degree}
                onChange={(e) => handleChange("degree", e.target.value)}
              >
                <option value="کاردانی">کاردانی</option>
                <option value="کارشناسی">کارشناسی</option>
                <option value="کارشناسی ارشد">کارشناسی ارشد</option>
                <option value="دکتری">دکتری</option>
              </select>
            </Field>

            <Field label="سال ورود">
              <input
                type="number"
                className={inputClass}
                value={form.entryYear}
                onChange={(e) =>
                  handleChange("entryYear", Number(e.target.value))
                }
                required
              />
            </Field>

            <Field label="وضعیت حساب">
              <select
                className={inputClass}
                value={form.status}
                onChange={(e) => handleChange("status", e.target.value)}
              >
                <option value="active">فعال</option>
                <option value="inactive">غیرفعال</option>
                <option value="suspended">تعلیق شده</option>
              </select>
            </Field>
          </div>

          {error && <p className="text-sm text-red-500">{error}</p>}

          <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="h-11 rounded-xl border border-border px-5 text-sm text-foreground transition hover:bg-card-secondary"
            >
              انصراف
            </button>

            <button
              type="submit"
              className="h-11 rounded-xl bg-primary px-5 text-sm font-medium text-white transition hover:opacity-90"
            >
              {student ? "ذخیره تغییرات" : "ثبت دانشجو"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const Field = ({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) => (
  <label className="block space-y-2">
    <span className="text-sm font-medium text-foreground">{label}</span>
    {children}
  </label>
);
