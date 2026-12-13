export type BedStatus = "available" | "occupied" | "pending" | "unavailable";
export type Bed = {
  id: number;
  status: BedStatus;
  label: string;
  name: string;
  major: string;
  photo: string;
  color: string;
};
export const statusInfo = {
  available: { label: "قابل انتخاب", color: "#71af94" },
  occupied: { label: "اشغال‌شده", color: "#7195c1" },
  pending: { label: "در انتظار تأیید", color: "#d4a268" },
  unavailable: { label: "غیرقابل انتخاب", color: "#a5adb5" },
};
export const configurations = [
  { id: "single4", label: "۴ تخت یک‌نفره", capacity: 4, bunk: false, area: 32 },
  { id: "bunk4", label: "۴ تخت · ۲ دوطبقه", capacity: 4, bunk: true, area: 24 },
  { id: "bunk6", label: "۶ تخت · ۳ دوطبقه", capacity: 6, bunk: true, area: 38 },
  { id: "bunk8", label: "۸ تخت · ۴ دوطبقه", capacity: 8, bunk: true, area: 44 },
];
export type Configuration = (typeof configurations)[number] & {
  units?: import("./roomFrontView").VisualUnit[];
};
export function createBeds(capacity: number): Bed[] {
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
  return Array.from({ length: capacity }, (_, i) => {
    const status = states[i];
    return {
      id: i + 1,
      status,
      ...statusInfo[status],
      name:
        status === "occupied"
          ? { 0: "محمدرضا کریمی", 4: "سینا محمودی", 6: "امیر حسینی" }[i] || "محمد رضایی"
          : status === "available"
            ? "آماده انتخاب شما"
            : status === "pending"
              ? "در حال بررسی درخواست"
              : "در حال آماده‌سازی",
      major:
        status === "occupied"
          ? i === 4
            ? "مهندسی صنایع"
            : "مهندسی کامپیوتر"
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

export { default } from "./roomFrontView";
