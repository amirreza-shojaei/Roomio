
import type { Review } from "../types/review.types";

export const mockReviews: Review[] = [
  {
    id: 1,
    rating: 5,
    comment:
      "هم‌اتاقی بسیار منظم و مسئولیت‌پذیری است. به زمان استراحت دیگران احترام می‌گذارد و در کارهای مشترک همیشه همکاری می‌کند.",
    createdAt: "2026-11-20T10:30:00Z",
    author: {
      id: 12,
      fullName: "حسین اکبری",
      avatarUrl: "https://i.pravatar.cc/100?img=51",
    },
    context: {
      type: "former-roommate",
      title: "هم‌اتاقی سابق",
      description: "اقامت مشترک در اتاق ۲۰۴",
    },
  },
  {
    id: 2,
    rating: 4,
    comment:
      "رفتار بسیار خوبی دارد و در محیط مشترک همکاری می‌کند. فضای اتاق در زمان حضور او همیشه مرتب است.",
    createdAt: "2026-10-12T08:20:00Z",
    author: {
      id: 13,
      fullName: "رضا نوری",
      avatarUrl: "https://i.pravatar.cc/100?img=8",
    },
    context: {
      type: "roommate",
      title: "هم‌اتاقی",
      description: "اقامت مشترک در اتاق ۲۰۴",
    },
  },
  {
    id: 3,
    rating: 5,
    comment:
      "فردی خوش‌برخورد و همراه است. در کارهای گروهی مسئولیت‌پذیر است و همیشه به دیگران کمک می‌کند.",
    createdAt: "2026-09-05T14:15:00Z",
    author: {
      id: 14,
      fullName: "امیر رضایی",
      avatarUrl: "https://i.pravatar.cc/100?img=33",
    },
    context: {
      type: "floor-mate",
      title: "هم‌طبقه‌ای",
      description: "ساختمان شماره ۲",
    },
  },
  {
    id: 4,
    rating: 3,
    comment:
      "در مجموع تجربه خوبی داشتیم. گاهی هماهنگی در برنامه‌های مشترک می‌توانست بهتر باشد.",
    createdAt: "2026-08-18T12:00:00Z",
    author: {
      id: 15,
      fullName: "سینا محمدی",
      avatarUrl: "https://i.pravatar.cc/100?img=22",
    },
    context: {
      type: "former-roommate",
      title: "هم‌اتاقی سابق",
      description: "اقامت مشترک در خوابگاه",
    },
  },
  {
    id: 5,
    rating: 5,
    comment:
      "بسیار محترم، آرام و اهل همکاری است. برای زندگی در فضای مشترک انتخاب مناسبی است.",
    createdAt: "2026-07-10T09:00:00Z",
    author: {
      id: 16,
      fullName: "مهدی صادقی",
      avatarUrl: "https://i.pravatar.cc/100?img=20",
    },
    context: {
      type: "roommate",
      title: "هم‌اتاقی",
      description: "اقامت مشترک در اتاق ۲۰۴",
    },
  },
];
