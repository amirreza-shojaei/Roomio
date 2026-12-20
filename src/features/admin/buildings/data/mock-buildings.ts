
import type { Building, Room } from "../types/building.types";

export const initialBuildings: Building[] = [
  {
    id: "building-1",
    name: "خوابگاه شهید بهشتی",
    code: "ساختمان A",
    floors: 4,
    status: "active",
    gender:"male"
  },
  {
    id: "building-2",
    name: "خوابگاه فرهنگ",
    code: "ساختمان B",
    floors: 3,
    status: "active",
     gender:"male"
  },
  {
    id: "building-3",
    name: "خوابگاه دانش",
    code: "ساختمان C",
    floors: 4,
    status: "active",
     gender:"female"
  },
];

export const initialRooms: Room[] = [
  {
    id: "room-204",
    buildingId: "building-1",
    number: "۲۰۴",
    floor: 2,
    capacity: 4,
    occupied: 3,
    facilities: ["کولر", "میز مطالعه", "نورگیر"],
    status: "available",
        area:30
  },
  {
    id: "room-205",
    buildingId: "building-1",
    number: "۲۰۵",
    floor: 2,
    capacity: 4,
    occupied: 4,
    facilities: ["کولر", "بالکن", "کمد دیواری"],
    status: "full",    area:30
  },
  {
    id: "room-206",
    buildingId: "building-1",
    number: "۲۰۶",
    floor: 2,
    capacity: 3,
    occupied: 2,
    facilities: ["میز مطالعه", "نورگیر"],
    status: "available",    area:30
  },
  {
    id: "room-207",
    buildingId: "building-1",
    number: "۲۰۷",
    floor: 2,
    capacity: 4,
    occupied: 0,
    facilities: ["کولر", "میز مطالعه"],
    status: "maintenance",    area:30
  },
  {
    id: "room-301",
    buildingId: "building-1",
    number: "۳۰۱",
    floor: 3,
    capacity: 4,
    occupied: 4,
    facilities: ["بالکن", "کمد دیواری"],
    status: "full",    area:30
  },
  {
    id: "room-108",
    buildingId: "building-2",
    number: "۱۰۸",
    floor: 1,
    capacity: 4,
    occupied: 2,
    facilities: ["کولر", "نورگیر"],
    status: "available",    area:30
  },
  {
    id: "room-212",
    buildingId: "building-2",
    number: "۲۱۲",
    floor: 2,
    capacity: 3,
    occupied: 3,
    facilities: ["میز مطالعه", "کمد دیواری"],
    status: "full",    area:30
  },
  {
    id: "room-312",
    buildingId: "building-3",
    number: "۳۱۲",
    floor: 3,
    capacity: 4,
    occupied: 1,
    facilities: ["بالکن", "کولر", "نورگیر"],
    status: "available",    area:30
  },
];
