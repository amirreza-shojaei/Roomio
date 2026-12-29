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


  export type CurrentRoomResponse = {
  success: boolean;
  message: string;
  code: string;

  reservation: {
    id: number;
    status: string;
    start_date: string;
    end_date: string | null;
  };

  room: Record<string, unknown>;
  bed: Record<string, unknown>;

  stay: {
    started_on: string;
    days: number;
  };

  room_rating: {
    count: number;
    average: number;
    rating_distribution: Record<string, number>;
  };

  roommates: unknown[];
  beds: unknown[];
  reviewStats: unknown;
  reviews: unknown[];
  myRoomReview: unknown | null;

  currentRoom: {
    roomId: number;
    roomNumber: string;
    buildingId: number;
    buildingName: string;
    floor: number;
    floorLabel: string;
    side: string;
    campus: string;
    organizationAddress: string;
    genderLabel: string;
    description: string;
    area: number;
    capacity: number;
    occupiedBeds: number;
    pendingBeds: number;
    availableBeds: number;
    facilities: string[];
    amenities: string[];
    accommodationRules: string[];
    rating: number;
    ratingCount: number;
    updatedAt: string;
    compatibilityPercent: number | null;
    compatibilityReason: string | null;
  };

  myBed: {
    id: number;
    number: string;
    description: string;
    status: string;
    positionLabel: string | null;
    reservationId: number;
    startDate: string;
    endDate: string | null;
  };

  roomMeta: {
    number: string;
    building: string;
    floor: string;
    side: string;
    genderLabel: string;
    campus: string;
    rating: number;
    ratingCount: number;
    updatedAt: string;
  };

  configuration: {
    capacity: number;
    area: number;
    label: string;
    bunk: unknown | null;
  };

  roomAbout: Record<string, unknown>;
  receivedReviews: unknown[];
};