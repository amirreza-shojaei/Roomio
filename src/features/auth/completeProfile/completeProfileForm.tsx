"use client";

import { useState, type FormEvent, type ChangeEvent } from "react";
import { useRouter } from "next/navigation";

import { ProfilePhotoSection } from "./profilePhotoSection";
import { AcademicSection } from "./academicSection";
import { LifestyleSection } from "./lifestyleSection";
import { SensitivitiesSection } from "./sensetivitiesSection";
import { DescriptionSection } from "./descriptionSection";
import { FormActions } from "./formActions";

import {
  initialProfileForm,
  type ProfileForm,
} from "../types/auth.types";

export function CompleteProfileForm() {
  const router = useRouter();

  const [photo, setPhoto] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState("");
  const [error, setError] = useState("");
  const [form, setForm] = useState<ProfileForm>(initialProfileForm);

  const updateField = (name: string, value: string) => {
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handlePhotoChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("لطفاً یک فایل تصویری انتخاب کنید.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError("حجم تصویر نباید بیشتر از ۵ مگابایت باشد.");
      return;
    }

    setError("");
    setPhoto(file);

    const reader = new FileReader();
    reader.onload = () => setPhotoPreview(String(reader.result));
    reader.readAsDataURL(file);
  };

  const toggleSensitivity = (value: string) => {
    setForm((prev) => ({
      ...prev,
      environmentalSensitivities: prev.environmentalSensitivities.includes(value)
        ? prev.environmentalSensitivities.filter((i) => i !== value)
        : [...prev.environmentalSensitivities, value],
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    const required: (keyof ProfileForm)[] = [
      "major",
      "degree",
      "entryYear",
      "sleepSchedule",
      "cleanliness",
      "noiseTolerance",
      "studyHabit",
      "socialPersonality",
      "smoking",
    ];

    if (required.some((k) => !form[k])) {
      setError("لطفاً تمام فیلدهای ضروری را تکمیل کنید.");
      return;
    }

    let photoData = "";
    if (photo) {
      photoData = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = reject;
        reader.readAsDataURL(photo);
      });
    }

    localStorage.setItem(
      "studentProfile",
      JSON.stringify({ ...form, photo: photoData, completedAt: new Date().toISOString() }),
    );
    localStorage.setItem("profileCompleted", "true");
    sessionStorage.removeItem("registrationDraft");

    router.push("/dashboard");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid items-start gap-6 lg:grid-cols-3">
        <ProfilePhotoSection preview={photoPreview} onChange={handlePhotoChange} />
        <AcademicSection form={form} updateField={updateField} />
      </div>

      <LifestyleSection form={form} updateField={updateField} />

      <div className="grid items-start gap-6 lg:grid-cols-2">
        <SensitivitiesSection form={form} toggleSensitivity={toggleSensitivity} />
        <DescriptionSection form={form} updateField={updateField} />
      </div>

      {error && (
        <div className="rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      <FormActions onBack={() => router.push("/register")} />
    </form>
  );
}