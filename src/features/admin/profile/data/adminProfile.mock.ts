
import type { AdminProfile } from "../types/adminProfile.types";

export const initialAdminProfile: AdminProfile = {
  id: 1,
  firstName: "محمد",
  lastName: "احمدی",
  email: "admin@roomio.ir",
  phone: "09123456789",
  avatar: null,
  position: "مدیر خوابگاه",
  employeeCode: "ADM-1001",

  organization: {
    id: 1,
    name: "خوابگاه مرکزی",
    code: "ROOM-001",
    address: "تهران، خیابان دانشگاه",
  },

  createdAt: "2026-09-01T10:00:00",
};
