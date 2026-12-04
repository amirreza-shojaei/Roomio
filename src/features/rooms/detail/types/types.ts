export type BedStatus = "available" | "occupied" | "pending" | "unavailable";

export type Bed = {
  id: number;
  status: BedStatus;
  label: string;
  name: string;
  major: string;
  photo: string;
  color: string;
};

export type Position = "back-left" | "back-right" | "front-left" | "front-right";

export type VisualUnit = {
  position: Position;
  bedIds: number[];
};

export type Configuration = {
  id: string;
  label: string;
  capacity: number;
  bunk: boolean;
  area: number;
  units?: VisualUnit[];
};

export type RoomMeta = {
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

export type Amenity = {
  icon: string;
  label: string;
};

export type Review = {
  id: string;
  name: string;
  role: string;
  avatar: string;
  text: string;
  date: string;
  rating: number;
};

export type RoomDetailTab = "overview" | "facilities" | "rules" | "reviews";