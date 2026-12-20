export const RESERVATION_ENDPOINTS = {

  // دریافت لیست رزروهای مجموعه
  GET_ORGANIZATION_RESERVATIONS: (organizationId:number) =>
    `/allocations/api/v1/organizations/${organizationId}/reservations/`,

  // بررسی و تأیید یا رد درخواست رزرو
  REVIEW_RESERVATION: (organizationId:number, reservationId:number) =>
    `/allocations/api/v1/organizations/${organizationId}/reservations/${reservationId}/review/`,

  // دریافت لیست بلوک‌های مجموعه
  GET_ORGANIZATION_BLOCKS: (organizationId:number) =>
    `/dormitories/api/v1/organizations/${organizationId}/blocks/`,

  // ایجاد بلوک جدید
  CREATE_BLOCK: (organizationId:number) =>
    `/dormitories/api/v1/organizations/${organizationId}/blocks/`,

  // ایجاد اتاق در یک بلوک
  CREATE_ROOM: (organizationId:number, blockId:number) =>
    `/dormitories/api/v1/organizations/${organizationId}/blocks/${blockId}/rooms/`,

  // دریافت لیست تخت‌های یک اتاق
  GET_ROOM_BEDS: (organizationId:number, blockId:number, roomId:number) =>
    `/dormitories/api/v1/organizations/${organizationId}/blocks/${blockId}/rooms/${roomId}/beds/`,

  // ایجاد تخت جدید در یک اتاق
  CREATE_BED: (organizationId:number, blockId:number, roomId:number) =>
    `/dormitories/api/v1/organizations/${organizationId}/blocks/${blockId}/rooms/${roomId}/beds/`,
};


//example ?status=PENDING&page=1&page_size=20
//List status - ALL PENDING APPROVED REJECTED CANCELLED
export const QUERY_PARAMETER ={
    GET_RESERVATION_LIST : (status:string,page:number,pageSize:number)=>{
        `?status=${status}&page=${page}&page_size=${pageSize}`
    }
}