/** Backend role values (exact strings from API). */
export type BackendRole =
  | "STUDENT"
  | "SUPER_ADMIN"
  | "ORGANIZATION_ADMIN";

/** UI-facing role groups used for routing and layout. */
export type AppRole = "student" | "admin";

export interface AuthTokens {
  access: string;
  refresh: string;
}

export interface AuthUser {
  id: number | string;
  username?: string;
  firstName: string;
  lastName: string;
  email: string;
  role: BackendRole;
  mustChangePassword: boolean;
}

export interface LoginPayload {
  /** Student number / username OR email — detected automatically. */
  identity: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  tokens: AuthTokens;
  user: {
    id: number | string;
    username?: string;
    first_name: string;
    last_name: string;
    email: string;
    role: BackendRole;
    must_change_password: boolean;
  };
}

export interface MeResponse {
  success: boolean;
  message: string;
  code?: string;
  user: {
    id: number | string;
    first_name: string;
    last_name: string;
    email: string;
    role: BackendRole;
  };
}

export interface ChangePasswordPayload {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export interface ChangePasswordResponse {
  success: boolean;
  message: string;
  code?: string;
}

export interface RefreshResponse {
  success: boolean;
  message?: string;
  tokens?: AuthTokens;
  access?: string;
  refresh?: string;
}

/* ---------- Complete profile (existing feature) ---------- */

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

/** Normalize snake_case user payload from API into AuthUser. */
export function mapApiUser(raw: {
  id: number | string;
  username?: string;
  first_name: string;
  last_name: string;
  email: string;
  role: BackendRole;
  must_change_password?: boolean;
}): AuthUser {
  return {
    id: raw.id,
    username: raw.username,
    firstName: raw.first_name,
    lastName: raw.last_name,
    email: raw.email,
    role: raw.role,
    mustChangePassword: Boolean(raw.must_change_password),
  };
}
