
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
  | "email"
  | "phone"
  | "gender"
  | "major"
  | "degree"
  | "entryYear"
  | "status"
>;