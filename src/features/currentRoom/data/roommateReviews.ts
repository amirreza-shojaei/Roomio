import type { RoommateReview } from "../types/types";

export const roommateReviews: RoommateReview[] = [
  {
    id: 1,
    roommateId: 1,
    author: "حسین اکبری",
    authorPhoto: "https://i.pravatar.cc/80?img=51",
    rating: 5,
    text: "بسیار منظم و همراه. به زمان استراحت بقیه احترام می‌ذاره و در کارهای مشترک همیشه همکاری می‌کنه.",
    date: "خرداد ۱۴۰۵",
  },
  {
    id: 2,
    roommateId: 1,
    author: "علی احمدی",
    authorPhoto: "https://i.pravatar.cc/80?img=15",
    rating: 4.5,
    text: "آروم و اهل مطالعه. برای درس خوندن عالیه ولی بعضی وقتا خیلی ساکته!",
    date: "اسفند ۱۴۰۴",
  },
  {
    id: 3,
    roommateId: 2,
    author: "رضا نوری",
    authorPhoto: "https://i.pravatar.cc/80?img=8",
    rating: 5,
    text: "خیلی خوش‌برخورد و باانرژی. همیشه جو اتاق رو شاد نگه می‌داره.",
    date: "شهریور ۱۴۰۵",
  },
  {
    id: 4,
    roommateId: 3,
    author: "مهدی صادقی",
    authorPhoto: "https://i.pravatar.cc/80?img=20",
    rating: 4,
    text: "همراه و منعطف. گاهی دیر می‌خوابه ولی سر و صدا نمی‌کنه.",
    date: "تیر ۱۴۰۵",
  },
];