export type BuildingStatus = "active" | "inactive";
export type BuildingGender = "male" | "female";
export type RoomStatus = "available" | "full" | "maintenance";
export interface Building {
  id: string;
  organizationId: string;
  name: string;
  code: string;
  floors: number;
  gender: BuildingGender;
  status: BuildingStatus;
  isActive: boolean;
  totalRooms: number;
  activeRooms: number;
  capacity: number;
  occupied: number;
  pending: number;
  description?: string;
}
export interface Bed {
  id: string;
  roomId: string;
  bedNumber: string;
  isActive: boolean;
}
export interface Room {
  id: string;
  buildingId: string;
  number: string;
  floor: number;
  capacity: number;
  occupied: number;
  pending: number;
  facilities: string[];
  status: RoomStatus;
  description?: string;
  isActive: boolean;
  beds: Bed[];
}
export interface BuildingFormValues {
  name: string;
  code: string;
  floors: number;
  gender?: BuildingGender;
  description?: string;
}
export interface RoomFormValues {
  number: string;
  floor: number;
  capacity: number;
  facilities: string[];
  status: RoomStatus;
  description: string;
}
export interface CreateBuildingPayload {
  name: string;
  code: string;
  floors: number;
  gender: BuildingGender;
  description?: string;
}
export type UpdateBuildingPayload = Omit<CreateBuildingPayload, "gender">;
export interface RoomPayload {
  number: string;
  floor: number;
  capacity: number;
  facilities: string[];
  status: RoomStatus;
  description: string;
}
export interface BlocksResponse {
  success: boolean;
  count: number;
  blocks: Building[];
}
export interface RoomsResponse {
  success: boolean;
  count: number;
  rooms: Room[];
}
