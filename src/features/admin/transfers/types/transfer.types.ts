
export type TransferStatus =
  | "pending"
  | "approved"
  | "rejected";

export interface TransferRequest {
  id: number;

  student: {
    id: number;
    name: string;
    studentNumber: string;
    phone: string;
    avatar?: string;
  };

  currentRoom: {
    building: string;
    roomNumber: string;
    floor: number;
  };

  targetRoom: {
    building: string;
    roomNumber: string;
    floor: number;
  };

  reason: string;
  description: string;

  status: TransferStatus;

  adminNote?: string;

  createdAt: number;
  reviewedAt?: number;
}
