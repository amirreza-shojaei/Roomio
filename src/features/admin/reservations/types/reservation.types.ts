
export type ReservationStatus =
  | "pending"
  | "approved"
  | "rejected"
  | "cancelled";

export type CompatibilityLevel =
  | "excellent"
  | "good"
  | "moderate"
  | "low";

export interface ReservationStudent {
  id: number;
  firstName: string;
  lastName: string;
  studentNumber: string;
  phone: string;
  email: string;
  major: string;
  degree: string;
  entryYear: number;
  avatar: string | null;

  lifestyle: {
    sleepSchedule: string;
    cleanliness: string;
    noiseTolerance: string;
    studyHabit: string;
    socialPersonality: string;
    smoking: string;
    sensitivities: string[];
  };
}

export interface ReservationRoom {
  id: number;
  building: string;
  roomNumber: string;
  floor: number;
  capacity: number;
  occupied: number;
  availableBeds: number;
  configuration: string;
}

export interface ReservationCompatibility {
  score: number;
  level: CompatibilityLevel;
  summary: string;

  factors: {
    title: string;
    studentPreference: string;
    roomCondition: string;
    score: number;
  }[];
}

export interface Reservation {
  id: number;
  trackingCode: string;

  student: ReservationStudent;
  room: ReservationRoom;

  compatibility: ReservationCompatibility;

  status: ReservationStatus;

  requestedAt: string;
  reviewedAt: string | null;
  rejectionReason: string | null;
}

export type ReservationFilters = {
  search: string;
  status: ReservationStatus | "all";
  compatibility: CompatibilityLevel | "all";
};

export type ReservationDecisionPayload = {
  reservationId: number;
  status: "approved" | "rejected";
  rejectionReason?: string;
};
/////////

export interface ReservationPayload {
    action :"APPROVE"| "REJECT";
    decision_note? :string
}

export interface CreateBlockPayload {
    name:string;
    code:string;
    floors:number;
    gender:"mele"|"female";
}
export interface CreateRoomPayload {
    number:number;
    floor:number;
    capacity:number;
    occupied:number;
    area:string;
    description:string;
    facilities:string[];
    roomStauts:"available" | "full" | "maintenance";

}
