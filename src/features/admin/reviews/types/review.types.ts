export type ReviewStatus = "published" | "hidden" | "pending";

export type ReviewRating = 1 | 2 | 3 | 4 | 5;

export type ReviewType = "room" | "person";

/* ----- پایه مشترک (فقط برای ارث‌بری داخلی) ----- */
interface BaseReview {
  id: number;
  studentName: string;
  studentNumber: string;
  avatar?: string;
  rating: ReviewRating;
  comment: string;
  createdAt: string;
  status: ReviewStatus;
}

/* ----- نظر روی اتاق ----- */
export interface RoomReview extends BaseReview {
  type: "room";
  roomNumber: string;
  buildingName: string;
}

/* ----- نظر روی شخص ----- */
export interface PersonReview extends BaseReview {
  type: "person";
  targetStudentName: string;
  targetStudentNumber: string;
  roomNumber: string;
  buildingName: string;
}

/* ----- union اصلی ----- */
export type Review = RoomReview | PersonReview;

export type ReviewStatusFilter = ReviewStatus | "all";
export type ReviewTypeFilter = ReviewType | "all";
export type ReviewSortOption = "newest" | "oldest" | "highest" | "lowest";


///////

export interface ReviewPayload {
  status :"PENDING" | "PUBLISHED" | "HIDDEN";
  moderation_note ?:string
}