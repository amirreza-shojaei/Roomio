import type { Bed, BedStatus } from "../types/types";
import { statusInfo } from "./statusInfo";

const states: BedStatus[] = [
  "occupied",
  "available",
  "pending",
  "unavailable",
  "occupied",
  "available",
  "occupied",
  "available",
];

const occupiedNames: Record<number, string> = {
  0: "محمدرضا کریمی",
  4: "سینا محمودی",
  6: "امیر حسینی",
};

const occupiedMajors: Record<number, string> = {
  4: "مهندسی صنایع",
};

export function createBeds(
  capacity: number,
  occupiedCount?: number,
): Bed[] {
  return Array.from({ length: capacity }, (_, i) => {
    const status =
      occupiedCount !== undefined
        ? i < occupiedCount
          ? "occupied"
          : "available"
        : states[i] ?? "unavailable";

    return {
      id: i + 1,
      status,
      ...statusInfo[status],

      name:
        status === "occupied"
          ? occupiedNames[i] || "محمد رضایی"
          : status === "available"
            ? "آماده انتخاب شما"
            : status === "pending"
              ? "در حال بررسی درخواست"
              : "در حال آماده‌سازی",

      major:
        status === "occupied"
          ? occupiedMajors[i] || "مهندسی کامپیوتر"
          : status === "available"
            ? "فضای شخصی با میز و کمد اختصاصی"
            : status === "pending"
              ? "این تخت موقتاً رزرو شده است"
              : "این تخت فعلاً در دسترس نیست",

      photo:
        status === "occupied"
          ? `https://i.pravatar.cc/120?img=${i === 0 ? 12 : i === 4 ? 33 : 13}`
          : "",
    };
  });
}