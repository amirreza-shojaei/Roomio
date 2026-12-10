export type Roommate = {
  id: number;
  name: string;
  major: string;
  year: string;
  photo: string;
  compatibility: number;
  bed: string;
  traits: string[];
  online: boolean;
  bio: string;
  lifestyle: { sleep: string; cleanliness: string; study: string; social: string };
  reviewScore: number;
};

export type RoommateReview = {
  id: number;
  roommateId: number;
  author: string;
  authorPhoto: string;
  rating: number;
  text: string;
  date: string;
};

export type ReceivedReview = {
  id: number;
  type: "about-me" | "about-room";
  title: string;
  subtitle: string;
  rating: number;
  text: string;
  author: string;
  authorPhoto: string;
  authorNote: string;
};

export type CurrentRoomInfo = {
  roomNumber: string;
  building: string;
  floor: string;
  side: string;
  campus: string;
  ownBed: string;
  ownBedNote: string;
  staySince: string;
  stayDays: number;
  averageRating: number;
};

export type CurrentDialog =
  | { type: "profile"; roommate: Roommate }
  | { type: "roommate-reviews"; roommate: Roommate }
  | { type: "rate-roommate"; roommate: Roommate }
  | null;