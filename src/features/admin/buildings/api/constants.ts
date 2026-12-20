export const DORMITORY_ENDPOINTS = {
  blocksList: (organizationId: number) =>
    `/dormitories/api/v1/organizations/${organizationId}/blocks/`,

  createRoom: (organizationId: number, blockId: number) =>
    `/dormitories/api/v1/organizations/${organizationId}/blocks/${blockId}/rooms/`,
  roomsList: () => `/dormitories/api/v1/rooms`,
  roomDetails: (roomId: number) => `/dormitories/api/v1/rooms/${roomId}`,

  beds: (organizationId: number, blockId: number, roomId: number) =>
    `/dormitories/api/v1/organizations/${organizationId}/blocks/${blockId}/rooms/${roomId}/beds/`,
} as const;
