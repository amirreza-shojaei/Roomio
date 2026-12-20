
export const REVIEWS_ENDPOINTS = {
  // ================================
  // Reviews Management
  // ================================

  // دریافت لیست نظرات برای مدیریت
  GET_ORGANIZATION_REVIEWS:(organizationId:number) =>
      `/interactions/api/v1/organizations/${organizationId}/reviews/`,

  // مدیریت انتشار، مخفی‌سازی یا تأیید نظر
  MODERATE_REVIEW: (organizationId:number, reviewType:string, reviewId:number) =>
      `/interactions/api/v1/organizations/${organizationId}/reviews/${reviewType}/${reviewId}/moderation/`,
};

//example ?type=ALL&status=PENDING&page=1&page_size=20
//List status ALL, PENDING, PUBLISHED, HIDDEN
// List type ALL, ROOM, STUDENT
export const QUERY_PARAMETER ={
    GET_REVIEW_LIST : (status:string,type:string,pageSize:number,page:number)=>{
        `?type=${type}&status=${status}&page=${page}&page_size=${pageSize}`
    }
}