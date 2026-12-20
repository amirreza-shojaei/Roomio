
export type StudentStatus =
  | "active"
  | "inactive"
  | "suspended";

export type StudentGender =
  | "male"
  | "female";

export type AccommodationStatus =
  | "accommodated"
  | "waiting"
  | "not-accommodated";

export interface Student {
  id: string;
  studentNumber: string;
  nationalId :string ;
  firstName: string;
  lastName: string;

  email: string;
  phone: string;

  gender: StudentGender;

  major: string;
  degree: string;
  entryYear: number;

  status: StudentStatus;
  accommodationStatus: AccommodationStatus;

  buildingName?: string;
  roomNumber?: string;

  createdAt: string;
}

export type StudentSortOption =
  | "newest"
  | "oldest"
  | "name";

export interface StudentFiltersState {
  search: string;
  status: StudentStatus | "all";
  accommodation: AccommodationStatus | "all";
  gender: StudentGender | "all";
}

export type StudentFormValues = Pick<
  Student,
  | "studentNumber"
  | "firstName"
  | "lastName"
  |  "nationalId"
  | "email"
  | "phone"
  | "gender"
  | "major"
  | "degree"
  | "entryYear"
  | "status"
>;


export interface BackendStudent {
  id: number;
  organization_id: number;
  national_id :string;
  first_name: string;
  last_name: string;
  student_number: string;
  phone_number: string;
  student_email: string;
  user_id: number;
  verification_status: "PENDING" | "VERIFIED";
  user_is_active: boolean;
  must_change_password: boolean;
  created_by: number;
  claimed_at: string | null;
  created_at: string;
  updated_at: string;
}
 /////
export interface CreateStudentPayload {
    firstName: string;
  lastName: string;
  studentNumber: number;
  nationalId: number;
  phoneNumber: number;
  email: string;
  gender: "male" | "female";
  major: string;
  entryYear: string;
  statur: "accommodated" | "waiting" | "not-accommodated";
}