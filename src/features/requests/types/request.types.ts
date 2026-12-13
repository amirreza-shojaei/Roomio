export type RequestDirection = "sent" | "received";

export type RequestStatus =
  | "waiting_student"
  | "pending_admin"
  | "pending"
  | "approved"
  | "rejected"
  | "cancelled";

export type TargetBedStatus = "available" | "occupied";

export interface RequestLocation {
  building: string;
  roomNumber: string;
  floor: number;
  bedLabel: string;
}

export interface TransferRequest {
  id: number;
  direction: RequestDirection;
  status: RequestStatus;
  targetBedStatus: TargetBedStatus;
  student: {
    id: number;
    name: string;
    studentNumber: string;
    avatar?: string;
  };
  currentLocation: RequestLocation;
  targetLocation: RequestLocation;
  description: string;
  createdAt: string;
  updatedAt?: string;
  adminNote?: string;
}
