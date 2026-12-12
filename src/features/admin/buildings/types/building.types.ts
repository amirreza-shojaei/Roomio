
export type BuildingStatus = "active" | "inactive";

export type RoomStatus = "available" | "full" | "maintenance";

export interface Building {
  id: string;
  name: string;
  code: string;
  floors: number;
  status: BuildingStatus;
}

export interface Room {
  id: string;
  buildingId: string;
  number: string;
  floor: number;
  capacity: number;
  occupied: number;
  facilities: string[];
  status: RoomStatus;
  description?: string;
}

export interface BuildingFormValues {
  name: string;
  code: string;
  floors: number;
}

export interface RoomFormValues {
  number: string;
  floor: number;
  capacity: number;
  facilities: string[];
  status: RoomStatus;
  description: string;
}
