export const STUDENT_ENDPOINTS ={
    studentList : (organizationId :number)=>`/students/api/v1/organizations/${organizationId}/students/`,
    blockStudent : (organizationId :number ,studentId:number) => `/students/api/v1/organizations/${organizationId}/students/${studentId}/block/`
}

//example /students/api/v1/organizations/{organizationId}/students/?page=1&page_size=10
//List status - ALL PENDING APPROVED REJECTED CANCELLED
export const QUERY_PARAMETER ={
    GET_STUDENT_LIST : (page:number,pageSize:number)=>{
        `?page=${page}&page_size=${pageSize}`
    }
}