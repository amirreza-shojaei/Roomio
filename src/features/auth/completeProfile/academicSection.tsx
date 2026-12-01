import { SectionTitle } from "@/src/components/ui/sectionTitle";
import { degreeOptions } from "../lib/constants";
import type { ProfileForm } from "../types/auth.types";

export function AcademicSection({
  form,
  updateField,
}: {
  form: ProfileForm;
  updateField: (name: string, value: string) => void;
}) {
  return (
    <section className="h-full rounded-2xl border border-white/20 bg-white/30 p-5 sm:p-7 backdrop-blur-xl backdrop-saturate-150 shadow-xl shadow-white/20 lg:col-span-2">
      <SectionTitle
        number="۲"
        title="اطلاعات تحصیلی"
        description="اطلاعات مربوط به رشته و وضعیت تحصیلی خود را وارد کن."
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="mb-2 block text-sm font-medium text-foreground">رشته تحصیلی *</label>
          <input
            className=  "w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
            placeholder="مثلاً مهندسی کامپیوتر"
            value={form.major}
            onChange={(e) => updateField("major", e.target.value)}
            required
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-foreground">مقطع تحصیلی *</label>
          <select
            className=  "w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
            value={form.degree}
            onChange={(e) => updateField("degree", e.target.value)}
            required
          >
            <option value="">انتخاب مقطع</option>
            {degreeOptions.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-foreground">سال ورود *</label>
          <input
            className=  "w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
            type="number"
            placeholder="مثلاً ۱۴۰۳"
            min="1300"
            max="1500"
            value={form.entryYear}
            onChange={(e) => updateField("entryYear", e.target.value)}
            required
          />
        </div>
      </div>
    </section>
  );
}