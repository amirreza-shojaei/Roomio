export const API_BASE_URL =
  process.env.BACKEND_API_URL || "http://127.0.0.1:8000";
export const TOKEN_KEYS = {
  access: "roomio_access_token",
  refresh: "roomio_refresh_token",
  role :"roomio_role"
} as const;
export const AUTH_ENDPOINTS = {
  login: "/accounts/api/v1/login/",
  refresh: "/accounts/api/v1/refresh/",
  me: "/accounts/api/v1/me/",
  changePassword: "/accounts/api/v1/change-password/",
} as const;

export const STUDENT_ENDPOINTS = {
  list: (organizationId: number) =>
    `/students/api/v1/organizations/${organizationId}/students/`,
  create: (organizationId: number) =>
    `/students/api/v1/organizations/${organizationId}/students/`,
} as const;

export const DORMITORY_ENDPOINTS = {
  blocks: (organizationId: number) =>
    `/dormitories/api/v1/organizations/${organizationId}/blocks/`,

  rooms: (organizationId: number, blockId: number) =>
    `/dormitories/api/v1/organizations/${organizationId}/blocks/${blockId}/rooms/`,

  beds: (organizationId: number, blockId: number, roomId: number) =>
    `/dormitories/api/v1/organizations/${organizationId}/blocks/${blockId}/rooms/${roomId}/beds/`,
} as const;

export const ROLES = {
  ORGANIZATION_ADMIN: "ORGANIZATION_ADMIN",
  STUDENT: "STUDENT",
} as const;
