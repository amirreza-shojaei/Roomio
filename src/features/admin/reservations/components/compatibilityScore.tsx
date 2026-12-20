
import type {
  CompatibilityLevel,
} from "../types/reservation.types";

interface CompatibilityScoreProps {
  score: number;
  level: CompatibilityLevel;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
}

const levelConfig = {
  excellent: {
    label: "عالی",
    color: "text-emerald-600",
    bar: "bg-emerald-500",
    background: "bg-emerald-500/10",
  },
  good: {
    label: "خوب",
    color: "text-teal-600",
    bar: "bg-teal-500",
    background: "bg-teal-500/10",
  },
  moderate: {
    label: "متوسط",
    color: "text-amber-600",
    bar: "bg-amber-500",
    background: "bg-amber-500/10",
  },
  low: {
    label: "پایین",
    color: "text-red-600",
    bar: "bg-red-500",
    background: "bg-red-500/10",
  },
};

export default function CompatibilityScore({
  score,
  level,
  size = "md",
  showLabel = true,
}: CompatibilityScoreProps) {
  const config = levelConfig[level];

  const normalizedScore = Math.min(100, Math.max(0, score));

  if (size === "sm") {
    return (
      <div className="min-w-[110px]">
        <div className="mb-1 flex items-center justify-between gap-2">
          <span className={`text-xs font-bold ${config.color}`}>
            {normalizedScore}٪
          </span>

          {showLabel && (
            <span className="text-[10px] text-muted-foreground">
              {config.label}
            </span>
          )}
        </div>

        <div className="h-1.5 overflow-hidden rounded-full bg-card-secondary">
          <div
            className={`h-full rounded-full ${config.bar}`}
            style={{ width: `${normalizedScore}%` }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className={`rounded-2xl p-4 ${config.background}`}>
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs text-muted-foreground">
            درصد سازگاری
          </p>

          <p className={`mt-2 text-3xl font-extrabold ${config.color}`}>
            {normalizedScore}٪
          </p>
        </div>

        {showLabel && (
          <span className={`rounded-full bg-card px-3 py-1.5 text-xs font-semibold ${config.color}`}>
            {config.label}
          </span>
        )}
      </div>

      <div className="mt-4 h-2 overflow-hidden rounded-full bg-card/70">
        <div
          className={`h-full rounded-full transition-all ${config.bar}`}
          style={{ width: `${normalizedScore}%` }}
        />
      </div>

      <p className="mt-2 text-[10px] text-muted-foreground">
        امتیاز نمایشی آزمایشی؛ هنوز به سرویس هوش مصنوعی متصل نیست.
      </p>
    </div>
  );
}
