import { apiClient } from "@/src/lib/api/client";
import { useAuthStore } from "@/src/features/auth/contexts/authContext";
import type { BackendStudent } from "../types/student.types";

const getOrganizationId = (): number => {
  const id = useAuthStore.getState().organization?.id;

  if (!id) {
    throw new Error("اطلاعات سازمان در دسترس نیست.");
  }

  return id;
};

export interface CreateStudentPayload {
  student_number: string;
  first_name: string;
  last_name: string;
  student_email: string;
  phone_number: string;
}

export interface StudentListResponse {
  count: number;
  page: number;
  page_size: number;
  total_pages: number;
  next_page: number | null;
  previous_page: number | null;
  students: BackendStudent[];
}

interface CreateStudentResponse {
  student?: BackendStudent;
  data?: BackendStudent;
}

export const studentsApi = {
  async list(page = 1, pageSize = 10): Promise<StudentListResponse> {
    const organizationId = getOrganizationId();

    const { data } = await apiClient.get<StudentListResponse>(
      `/students/api/v1/organizations/${organizationId}/students/`,
      {
        params: {
          page,
          page_size: pageSize,
        },
      },
    );
    if (!data || !Array.isArray(data.students)) {
      throw new Error(
        "ساختار پاسخ دریافتی از سرور برای لیست دانشجویان معتبر نیست.",
      );
    }
    console.log(data);
    return data;
  },
  async create(payload: CreateStudentPayload): Promise<BackendStudent> {
    const organizationId = getOrganizationId();

    const { data } = await apiClient.post<CreateStudentResponse>(
      `/students/api/v1/organizations/${organizationId}/students/`,
      payload,
    );

    const student = data?.student ?? data?.data;

    if (!student) {
      throw new Error("پاسخ ثبت دانشجو شامل اطلاعات دانشجو نیست.");
    }

    return student;
  },

  /**
   * مسدود کردن حساب دانشجو
   */
  async block(studentId: number) {
    const organizationId = getOrganizationId();

    const { data } = await apiClient.post(
      `/students/api/v1/organizations/${organizationId}/students/${studentId}/block/`,
    );

    return data;
  },
};
