
import {
  Building2,
  BedDouble,
  ChartColumnIncreasing,
  ArrowLeftRight,
  MessageSquareText,
  CheckCircle2,
  Clock3,
  UserRound,
  type LucideIcon,
} from "lucide-react";

export interface DashboardStat {
  title: string;
  value: string;
  description: string;
  icon: LucideIcon;
  color: "blue" | "green" | "purple" | "orange" | "rose";
}

export const dashboardStats: DashboardStat[] = [
  {
    title: "کل ساختمان‌ها",
    value: "۳",
    description: "همه ساختمان‌ها فعال هستند",
    icon: Building2,
    color: "green",
  },
  {
    title: "کل اتاق‌ها",
    value: "۱۲۶",
    description: "۹ اتاق دارای ظرفیت خالی",
    icon: BedDouble,
    color: "blue",
  },
  {
    title: "نرخ اشغال",
    value: "۸۴٪",
    description: "۴۲۶ تخت از ۵۰۴ تخت",
    icon: ChartColumnIncreasing,
    color: "purple",
  },
  {
    title: "درخواست جابه‌جایی",
    value: "۸",
    description: "نیازمند بررسی مدیر",
    icon: ArrowLeftRight,
    color: "orange",
  },
  {
    title: "نظرات در انتظار",
    value: "۵",
    description: "نیازمند بررسی و تأیید",
    icon: MessageSquareText,
    color: "rose",
  },
];

export const buildingOccupancy = [
  {
    id: 1,
    name: "خوابگاه شهید بهشتی",
    code: "ساختمان A",
    occupied: 166,
    capacity: 192,
    color: "bg-emerald-500",
  },
  {
    id: 2,
    name: "خوابگاه فرهنگ",
    code: "ساختمان B",
    occupied: 121,
    capacity: 144,
    color: "bg-blue-500",
  },
  {
    id: 3,
    name: "خوابگاه دانش",
    code: "ساختمان C",
    occupied: 139,
    capacity: 168,
    color: "bg-violet-500",
  },
];

export interface DashboardActivity {
  id: number;
  title: string;
  description: string;
  time: string;
  icon: LucideIcon;
  color: string;
}

export const recentActivities: DashboardActivity[] = [
  {
    id: 1,
    title: "یک درخواست جابه‌جایی تأیید شد",
    description: "درخواست انتقال دانشجو به اتاق جدید",
    time: "۱۲ دقیقه پیش",
    icon: CheckCircle2,
    color: "text-emerald-600 bg-emerald-500/10",
  },
  {
    id: 2,
    title: "نظر جدیدی ثبت شد",
    description: "یک نظر برای اتاق ۲۰۴ ثبت شده است",
    time: "۳۵ دقیقه پیش",
    icon: MessageSquareText,
    color: "text-orange-600 bg-orange-500/10",
  },
  {
    id: 3,
    title: "ظرفیت یک اتاق تکمیل شد",
    description: "خوابگاه شهید بهشتی، طبقه سوم",
    time: "۱ ساعت پیش",
    icon: BedDouble,
    color: "text-blue-600 bg-blue-500/10",
  },
  {
    id: 4,
    title: "دانشجوی جدید به سامانه اضافه شد",
    description: "یک پرونده دانشجویی ثبت شده است",
    time: "۲ ساعت پیش",
    icon: UserRound,
    color: "text-violet-600 bg-violet-500/10",
  },
];

export const quickActions = [
  {
    title: "افزودن ساختمان یا اتاق",
    description: "مدیریت ساختمان‌ها و ظرفیت اتاق‌ها",
    href: "/admin/buildings",
    icon: Building2,
    color: "text-emerald-600 bg-emerald-500/10",
  },
  {
    title: "بررسی درخواست‌ها",
    description: "مشاهده درخواست‌های جابه‌جایی",
    href: "/admin/transfers",
    icon: ArrowLeftRight,
    color: "text-orange-600 bg-orange-500/10",
  },
  {
    title: "جستجوی دانشجو",
    description: "مشاهده اطلاعات و وضعیت تخصیص",
    href: "/admin/students",
    icon: UserRound,
    color: "text-blue-600 bg-blue-500/10",
  },
];
