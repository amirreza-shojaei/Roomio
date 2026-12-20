
export interface AdminProfile {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  avatar: string | null;
  position: string;
  employeeCode: string;
  organization: {
    id: number;
    name: string;
    code: string;
    address: string;
  };
  createdAt: string;
}

export type AdminProfileUpdate = Pick<
  AdminProfile,
  "firstName" | "lastName" | "phone" | "position"
>;
