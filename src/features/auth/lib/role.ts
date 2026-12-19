import type { AppRole, BackendRole } from "../types/auth.types";

const ADMIN_ROLES: BackendRole[] = ["SUPER_ADMIN", "ORGANIZATION_ADMIN"];

export function toAppRole(role: BackendRole): AppRole {
  return ADMIN_ROLES.includes(role) ? "admin" : "student";
}

export function isAdminRole(role: BackendRole): boolean {
  return ADMIN_ROLES.includes(role);
}

export function isStudentRole(role: BackendRole): boolean {
  return role === "STUDENT";
}

/** Home path after successful authentication. */
export function homePathForRole(role: BackendRole): string {
  return isAdminRole(role) ? "/admin/dashboard" : "/dashboard";
}

/**
 * Detect whether the identity field is an email or a username/student number.
 * Backend requires exactly one of username | email.
 */
export function resolveLoginIdentity(identity: string): {
  username?: string;
  email?: string;
} {
  const value = identity.trim();
  if (value.includes("@")) {
    return { email: value.toLowerCase() };
  }
  // Normalize Persian/Arabic digits to English for student numbers.
  const normalized = value.replace(/[۰-۹]/g, (d) =>
    String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)),
  ).replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));
  return { username: normalized };
}
