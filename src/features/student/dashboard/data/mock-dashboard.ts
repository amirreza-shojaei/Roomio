import type { StudentDashboard } from "../types/dashboard.types";

export const mockDashboard: StudentDashboard = {
  student: { name: "علی احمدی", email: "ali.ahmadi@example.com" },
  residence: {
    status: "تأیید شده", room_number: "۲۰۴", building: "ساختمان شماره ۲",
    floor: "طبقه دوم", wing: "ضلع جنوبی", bed: "A", bed_position: "کنار پنجره",
    roommates_count: 3, room_rating: 4.8,
  },
  notifications: [
    { id: 1, title: "درخواست جابه‌جایی شما ثبت شد.", description: "درخواست شما برای بررسی به مدیریت ارسال شد.", time: "۵ دقیقه پیش", read: false },
    { id: 2, title: "درخواست اقامت تأیید شد.", description: "تخصیص اتاق شما با موفقیت تأیید شد.", time: "۲ ساعت پیش", read: false },
    { id: 3, title: "پیام جدید در گفتگوی اتاق", description: "محمدرضا کریمی پیامی ارسال کرده است.", time: "دیروز", read: true },
  ],
};
