"use client";

import { useState, type FormEvent} from "react";
import { Check, X } from "lucide-react";
import EditProfileFormBody from "./editProfileDialogForm"
import type {
  ProfilePageData,
  ProfileUpdatePayload,
  LifestyleData,
  ProfileData,
} from "../types/profile.types";

interface EditProfileDialogProps {
  initialData: ProfilePageData;
  onClose: () => void;
  onSave: (updates: ProfileUpdatePayload) => void;
}


export default function EditProfileDialog({
  initialData,
  onClose,
  onSave,
}: EditProfileDialogProps) {
  const [profile, setProfile] = useState<ProfileData>({
    ...initialData.profile,
  });

  const [lifestyle, setLifestyle] = useState<LifestyleData>({
    ...initialData.lifestyle,
    preferences: initialData.lifestyle.preferences.map((item) => ({
      ...item,
      options: [...item.options],
    })),
    sensitivities: {
      ...initialData.lifestyle.sensitivities,
    },
    interests: [...initialData.lifestyle.interests],
  });

  const [error, setError] = useState("");

  const updateProfile = (key: keyof ProfileData, value: string) => {
    setProfile((current) => ({
      ...current,
      [key]: value,
    }));
  };

  const updatePreference = (key: string, value: string) => {
    setLifestyle((current) => ({
      ...current,
      preferences: current.preferences.map((item) =>
        item.key === key
          ? { ...item, selected: value }
          : item
      ),
    }));
  };

  const updateSensitivity = (
    key: keyof LifestyleData["sensitivities"],
    value: string
  ) => {
    setLifestyle((current) => ({
      ...current,
      sensitivities: {
        ...current.sensitivities,
        [key]: value,
      },
    }));
  };

  const toggleInterest = (interest: string) => {
    setLifestyle((current) => ({
      ...current,
      interests: current.interests.includes(interest)
        ? current.interests.filter((item) => item !== interest)
        : [...current.interests, interest],
    }));
  };

const handleSmokingChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
  setLifestyle((current) => ({
    ...current,
    smoking: event.target.value,
  }));
};

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!profile.name.trim()) {
      setError("لطفاً نام و نام خانوادگی را وارد کنید.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email)) {
      setError("لطفاً یک ایمیل معتبر وارد کنید.");
      return;
    }

    setError("");

    onSave({
      profile,
      lifestyle,
    });
  };

  return (
    <div
      className="fixed inset-0 z-100 flex items-center justify-center bg-black/55 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-profile-title"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <form
        onSubmit={handleSubmit}
        className="flex max-h-[95vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border p-5">
          <div>
            <h2
              id="edit-profile-title"
              className="text-base font-bold text-foreground"
            >
              ویرایش پروفایل
            </h2>

            <p className="mt-1 text-xs text-muted-foreground">
              اطلاعات شخصی و ترجیحات خود را به‌روزرسانی کنید.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="بستن پنجره"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-card-secondary hover:text-foreground"
          >
            <X size={19} />
          </button>
        </div>

        {/* Form Body */}
        <EditProfileFormBody
          profile ={profile}
          lifestyle={lifestyle}
          updateProfile={updateProfile}
          updatePreference={updatePreference}
          updateSensitivity={updateSensitivity}
          toggleInterest={toggleInterest}
          handleSmokingChange={handleSmokingChange}
          error={error}
        />

        {/* Footer Actions */}
        <div className="flex flex-col-reverse gap-2 border-t border-border p-4 sm:flex-row sm:justify-start sm:p-5">
          <button
            type="button"
            onClick={onClose}
            className="h-10 rounded-xl border border-border px-5 text-xs font-semibold text-foreground transition hover:bg-card-secondary"
          >
            انصراف
          </button>

          <button
            type="submit"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-xs font-semibold text-white transition hover:opacity-90"
          >
            <Check size={16} />
            ذخیره تغییرات
          </button>
        </div>
      </form>
    </div>
  );
}