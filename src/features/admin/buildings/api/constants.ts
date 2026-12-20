export const BUILDING_ENDPOINTS = {
  // Building / Block Management
  GET_BUILDINGS: (organizationId:number) =>
    `/dormitories/api/v1/organizations/${organizationId}/blocks/`,

  CREATE_BUILDING: (organizationId:number) =>
    `/dormitories/api/v1/organizations/${organizationId}/blocks/`,

  // Room Management
  CREATE_ROOM: (organizationId:number, buildingId:number) =>
    `/dormitories/api/v1/organizations/${organizationId}/blocks/${buildingId}/rooms/`,

  // Bed Management
  GET_ROOM_BEDS: (organizationId:number, buildingId:number, roomId:number) =>
    `/dormitories/api/v1/organizations/${organizationId}/blocks/${buildingId}/rooms/${roomId}/beds/`,

  CREATE_BED: (organizationId:number, buildingId:number, roomId:number) =>
    `/dormitories/api/v1/organizations/${organizationId}/blocks/${buildingId}/rooms/${roomId}/beds/`,
};