import type { PersonReview } from "../types/review.types";

export const mockPersonReviews: PersonReview[] = [
  {
    id: 101,
    type: "person",
    studentName: "علی احمدی",
    studentNumber: "40112345",
    targetStudentName: "محمد رضایی",
    targetStudentNumber: "40212345",
    rating: 5,
    comment: "فردی منظم، محترم و مسئولیت‌پذیر است.",
    roomNumber: "210",
    buildingName: "ساختمان شماره سه",
    status: "published",
    createdAt: "2026-12-10",
  },
  {
    id: 102,
    type: "person",
    studentName: "رضا کریمی",
    studentNumber: "40198765",
    targetStudentName: "امیر حسینی",
    targetStudentNumber: "40345678",
    rating: 4,
    comment: "همکاری خوبی داشت.",
    roomNumber: "301",
    buildingName: "ساختمان شماره یک",
    status: "pending",
    createdAt: "2026-12-08",
  },
];