export function FormActions({ onBack }: { onBack: () => void }) {
  return (
    <div className="flex flex-col-reverse gap-3 pb-8 sm:flex-row">
      <button
        type="button"
        onClick={onBack}
        className="rounded-xl border border-border px-6 py-3 text-sm font-medium text-foreground transition hover:bg-card-secondary"
      >
        بازگشت
      </button>

      <button
        type="submit"
        className="flex-1 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-white transition hover:opacity-90"
      >
        تکمیل ثبت‌نام و ورود به داشبورد
      </button>
    </div>
  );
}