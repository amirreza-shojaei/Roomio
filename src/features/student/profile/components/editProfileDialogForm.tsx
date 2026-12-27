
import type {
  LifestyleData,
  ProfileData,
} from "../types/profile.types";
import { Check } from "lucide-react";
import { FormField } from "../utils/formFiled";


interface ProfileFormBodyProps {
  profile: ProfileData;
  lifestyle: LifestyleData;
  updateProfile: (key: keyof ProfileData, value: string) => void;
  updatePreference: (key: string, value: string) => void;
  updateSensitivity: (
    key: keyof LifestyleData["sensitivities"],
    value: string,
  ) => void;
  toggleInterest: (interest: string) => void;
  handleSmokingChange: (event: React.ChangeEvent<HTMLSelectElement>) => void;
  error:string
}

const availableInterests = [
  "ورزش",
  "موسیقی",
  "مطالعه",
  "بازی‌های کامپیوتری",
  "فیلم و سینما",
  "طبیعت‌گردی",
  "برنامه‌نویسی",
  "هنر",
];

  const inputClass =
    "h-11 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/10";

  const selectClass =
    "h-11 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10";
 

export default function EditProfileFormBody({
  profile,
  lifestyle,
  updateProfile,
  updatePreference,
  updateSensitivity,
  toggleInterest,
  handleSmokingChange,
  error
}: ProfileFormBodyProps) {
 return (
    <div className="overflow-y-auto p-5">
      {/* Personal Information */}
      <section>
        <h3 className="mb-4 text-sm font-bold text-foreground">اطلاعات شخصی</h3>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField label="نام و نام خانوادگی" required>
            <div className="h-11 w-full rounded-xl border border-border bg-background px-3 py-3 text-sm text-foreground">
              {profile.name}
            </div>
          </FormField>

          <FormField label="شماره دانشجویی" required>
              <div className="h-11 w-full rounded-xl border border-border bg-background px-3 py-3 text-sm text-foreground">
              {profile.studentId}
            </div>
          </FormField>

          <FormField label="ایمیل دانشگاهی" required>
                          <div className="h-11 w-full rounded-xl border border-border bg-background px-3 py-3 text-sm text-foreground">
              {profile.email}
            </div>
          </FormField>

          <FormField label="شماره تماس" required>
                        <div className="h-11 w-full rounded-xl border border-border bg-background px-3 py-3 text-sm text-foreground">
              {profile.phone}
            </div>
          </FormField>

          <FormField label="رشته تحصیلی" required>
            <div className="h-11 w-full rounded-xl border border-border bg-background px-3 py-3 text-sm text-foreground">
              {profile.major}
            </div>
          </FormField>

          <FormField label="مقطع تحصیلی" required>
                        <div className="h-11 w-full rounded-xl border border-border bg-background px-3 py-3 text-sm text-foreground">
              {profile.degree}
            </div>
          </FormField>

          <FormField label="جنسیت" required>
                        <div className="h-11 w-full rounded-xl border border-border bg-background px-3 py-3 text-sm text-foreground">
              {profile.gender}
            </div>
          </FormField>

          <FormField label="سال ورود به دانشگاه" required>
            <div className="h-11 w-full rounded-xl border border-border bg-background px-3 py-3 text-sm text-foreground">
              {profile.entryYear}
            </div>
          </FormField>
        </div>
      </section>

      {/* Lifestyle Preferences */}
      <section className="mt-7 border-t border-border pt-6">
        <h3 className="mb-4 text-sm font-bold text-foreground">
          سبک زندگی و ترجیحات
        </h3>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {lifestyle.preferences.map((preference) => (
            <fieldset
              key={preference.key}
              className="rounded-xl border border-border p-3"
            >
              <legend className="px-1 text-xs font-semibold text-foreground">
                {preference.title}
              </legend>

              <div className="mt-2 flex flex-wrap gap-2">
                {preference.options.map((option) => {
                  const selected = preference.selected === option;

                  return (
                    <label
                      key={option}
                      className={`cursor-pointer rounded-lg border px-3 py-2 text-[11px] transition ${
                        selected
                          ? "border-primary/30 bg-primary/10 font-semibold text-primary"
                          : "border-border text-muted-foreground hover:bg-card-secondary"
                      }`}
                    >
                      <input
                        type="radio"
                        name={preference.key}
                        value={option}
                        checked={selected}
                        onChange={() =>
                          updatePreference(preference.key, option)
                        }
                        className="sr-only"
                      />

                      {option}
                    </label>
                  );
                })}
              </div>
            </fieldset>
          ))}
        </div>

        {/* Smoking */}
        <div className="mt-4">
          <FormField label="مصرف سیگار یا قلیان">
            <select
              className={selectClass}
              value={lifestyle.smoking}
              onChange={handleSmokingChange}
            >
              <option value="خیر">خیر</option>
              <option value="بله">بله</option>
            </select>
          </FormField>
        </div>
      </section>

      {/* Environmental Sensitivities */}
      <section className="mt-7 border-t border-border pt-6">
        <h3 className="mb-4 text-sm font-bold text-foreground">
          حساسیت‌های محیطی
        </h3>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <FormField label="حساسیت به نور">
            <select
              className={selectClass}
              value={lifestyle.sensitivities.light}
              onChange={(event) =>
                updateSensitivity("light", event.target.value)
              }
            >
              <option value="کم">کم</option>
              <option value="متوسط">متوسط</option>
              <option value="زیاد">زیاد</option>
            </select>
          </FormField>

          <FormField label="حساسیت به بو">
            <select
              className={selectClass}
              value={lifestyle.sensitivities.smell}
              onChange={(event) =>
                updateSensitivity("smell", event.target.value)
              }
            >
              <option value="کم">کم</option>
              <option value="متوسط">متوسط</option>
              <option value="زیاد">زیاد</option>
            </select>
          </FormField>

          <FormField label="حساسیت به دما">
            <select
              className={selectClass}
              value={lifestyle.sensitivities.temperature}
              onChange={(event) =>
                updateSensitivity("temperature", event.target.value)
              }
            >
              <option value="کم">کم</option>
              <option value="متوسط">متوسط</option>
              <option value="زیاد">زیاد</option>
            </select>
          </FormField>
        </div>
      </section>

      {/* Interests */}
      <section className="mt-7 border-t border-border pt-6">
        <h3 className="mb-4 text-sm font-bold text-foreground">
          علایق و سرگرمی‌ها
        </h3>

        <div className="flex flex-wrap gap-2">
          {availableInterests.map((interest) => {
            const selected = lifestyle.interests.includes(interest);

            return (
              <label
                key={interest}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-xs transition ${
                  selected
                    ? "border-primary/30 bg-primary/10 font-semibold text-primary"
                    : "border-border text-muted-foreground hover:bg-card-secondary"
                }`}
              >
                <input
                  type="checkbox"
                  checked={selected}
                  onChange={() => toggleInterest(interest)}
                  className="sr-only"
                />

                {selected && <Check size={13} />}
                {interest}
              </label>
            );
          })}
        </div>
      </section>

      {error && (
        <p
          role="alert"
          className="mt-5 rounded-xl bg-red-500/10 p-3 text-xs text-red-600 dark:text-red-400"
        >
          {error}
        </p>
      )}
    </div>
  );
}
