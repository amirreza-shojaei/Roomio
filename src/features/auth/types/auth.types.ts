
export type AuthMode = "login" | "register";

export type UserRole = "student" | "admin";

export interface LoginPayload {
  identity: string;
  password: string;
}

export interface RegisterPayload {
  firstName: string;
  lastName: string;
  studentNumber: string;
  phone: string;
  email: string;
  gender: "مرد" | "زن";
  password: string;
}

export interface AuthUser {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
}


export type ProfileForm = {
  major: string;
  degree: string;
  entryYear: string;
  sleepSchedule: string;
  cleanliness: string;
  noiseTolerance: string;
  studyHabit: string;
  socialPersonality: string;
  smoking: string;
  environmentalSensitivities: string[];
  description: string;
};

export const initialProfileForm: ProfileForm = {
  major: "",
  degree: "",
  entryYear: "",
  sleepSchedule: "",
  cleanliness: "",
  noiseTolerance: "",
  studyHabit: "",
  socialPersonality: "",
  smoking: "",
  environmentalSensitivities: [],
  description: "",
};