export type UserRole = "STUDENT" | "ORGANIZATION_ADMIN";

export interface AuthUser {
  id: number;
  username?: string;
  first_name: string;
  last_name: string;
  email: string;
  role: UserRole;
  must_change_password?: boolean;
}

export interface RefreshResponse {
  success: boolean;
  message: string;
  code?: string;
  access: string;
}

export interface ApiErrorResponse {
  success: false;
  message: string;
  code?: string;
  errors?: Record<string, unknown>;
}

export interface LoginPayload {
  username?: string;
  email?: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  tokens: {
    access: string;
    refresh: string;
  };
  user: AuthUser & {
    must_change_password?: boolean; 
  };
}

interface PrimaryOrganization {
  address: string;
  contact_email: string;
  contact_phone: string;
  description: string;
  id: number;
  is_active: boolean;
  name: string;
  type: string;
}

export interface MeResponse {
  success: boolean;
  message: string;
  code?: string;
  user: AuthUser;
  context?: {
    organization_admin: {
      primary_organization: PrimaryOrganization;
    };
  };
}

export interface ChangePasswordPayload {
  current_password: string;
  new_password: string;
  confirm_password: string;
}

export interface ChangePasswordResponse {
  success: boolean;
  message: string;
  code?: string;
  must_change_password: boolean;
}

export interface ProfileForm {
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
}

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
