
export type BuildingStatus = "active" | "inactive";

export type RoomStatus = "available" | "full" | "maintenance";

export interface Building {
  id: string;
  name: string;
  code: string;
  floors: number;
  status: BuildingStatus;
  gender:"male"| "female";
}

export interface Room {
  id: string;
  buildingId: string;
  number: string;
  floor: number;
  capacity: number;
  occupied: number;
  area:number;
  status:RoomStatus
  facilities: string[];
  description?: string;
}

export interface BuildingFormValues {
  name: string;
  code: string;
  floors: number;
    gender:"male"| "female";
}

export interface RoomFormValues {
  number: string;
  floor: number;
  capacity: number;
  facilities: string[];
  status: RoomStatus;
  description: string;
  area:number
}


////
export interface CreateBuildingPayload {
    name: string;
  code: string;
  floors: number;
  gender: "male" | "female";
  major: string;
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