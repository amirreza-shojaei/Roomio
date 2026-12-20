
"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { studentsApi } from "../api/studentsApi";

import type {
  BackendStudent,
  Student,
  StudentFormValues,
} from "../types/student.types";

// ============================================
// Backend -> Frontend Mapper
// ============================================

const mapStudent = (item: BackendStudent): Student => {
  const createdDate = new Date(item.created_at);

  return {
    id: String(item.id),

    studentNumber: item.student_number,
    nationalId :item.national_id,
    firstName: item.first_name,
    lastName: item.last_name,

    email: item.student_email ?? "",
    phone: item.phone_number ?? "",

    gender: "male",

    major: "",
    degree: "",

    entryYear: Number.isNaN(createdDate.getTime())
      ? new Date().getFullYear()
      : createdDate.getFullYear(),

    status: item.user_is_active ? "active" : "inactive",

    accommodationStatus: "not-accommodated",

    createdAt: item.created_at,
  };
};

// ============================================
// Hook
// ============================================

export function useStudents() {
  // ------------------------------------------
  // States
  // ------------------------------------------

  const [students, setStudents] = useState<Student[]>([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState<string | null>(null);

  const [search, setSearch] = useState("");

  const [statusFilter, setStatusFilter] = useState<
    "all" | Student["status"]
  >("all");

  const [accommodationFilter, setAccommodationFilter] = useState<
    "all" | Student["accommodationStatus"]
  >("all");

  const [genderFilter, setGenderFilter] = useState<
    "all" | Student["gender"]
  >("all");

  // ------------------------------------------
  // Pagination
  // ------------------------------------------

  const [page, setPage] = useState(1);

  const [pageSize] = useState(10);

  const [totalCount, setTotalCount] = useState(0);

  const [totalPages, setTotalPages] = useState(1);

  const [nextPage, setNextPage] = useState<number | null>(null);

  const [previousPage, setPreviousPage] = useState<number | null>(null);

  // ------------------------------------------
  // Request Management
  // ------------------------------------------

  
const requestId = useRef(0);

const loadStudents = useCallback(async () => {
  const currentRequestId = ++requestId.current;

  setLoading(true);
  setError(null);

  try {
    const response = await studentsApi.list(page, pageSize);

    if (currentRequestId !== requestId.current) return;

    setStudents(response.students.map(mapStudent));
    setTotalCount(response.count);
    setTotalPages(response.total_pages);
    setNextPage(response.next_page);
    setPreviousPage(response.previous_page);
  } catch (err) {
    if (currentRequestId !== requestId.current) return;

    setError(
      err instanceof Error
        ? err.message
        : "دریافت لیست دانشجویان ناموفق بود."
    );
  } finally {
    if (currentRequestId === requestId.current) {
      setLoading(false);
    }
  }
}, [page, pageSize]);


  // ------------------------------------------
  // Initial Fetch / Page Change
  // ------------------------------------------

 
useEffect(() => {
  let cancelled = false;

  const currentRequestId = ++requestId.current;

  const fetchStudents = async () => {
    try {
      // قبل از await هیچ setState اجرا نمی‌شود.
      const response = await studentsApi.list(page, pageSize);

      if (cancelled || currentRequestId !== requestId.current) {
        return;
      }

      setStudents(response.students.map(mapStudent));
      setTotalCount(response.count);
      setTotalPages(response.total_pages);
      setNextPage(response.next_page);
      setPreviousPage(response.previous_page);
      setError(null);
    } catch (err) {
      if (cancelled || currentRequestId !== requestId.current) {
        return;
      }

      setError(
        err instanceof Error
          ? err.message
          : "دریافت لیست دانشجویان ناموفق بود."
      );
    } finally {
      if (!cancelled && currentRequestId === requestId.current) {
        setLoading(false);
      }
    }
  };

  void fetchStudents();

  return () => {
    cancelled = true;
  };
}, [page, pageSize]);

  // ------------------------------------------
  // Manual Refresh
  // ------------------------------------------

const refresh = useCallback(async () => {
  await loadStudents();
}, [loadStudents]);

  // ------------------------------------------
  // Pagination Actions
  // ------------------------------------------

  const goToPage = useCallback(
    (newPage: number) => {
      if (newPage < 1 || newPage > totalPages) {
        return;
      }

      setPage(newPage);
    },
    [totalPages]
  );

  const goToNextPage = useCallback(() => {
    if (nextPage !== null) {
      setPage(nextPage);
    }
  }, [nextPage]);

  const goToPreviousPage = useCallback(() => {
    if (previousPage !== null) {
      setPage(previousPage);
    }
  }, [previousPage]);

  // ------------------------------------------
  // Filter Students
  // ------------------------------------------

  const filteredStudents = useMemo(() => {
    const query = search.trim().toLowerCase();

    return students.filter((student) => {
      const matchesSearch =
        !query ||
        `${student.firstName} ${student.lastName}`
          .toLowerCase()
          .includes(query) ||
        student.studentNumber.toLowerCase().includes(query) ||
        student.phone.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "all" ||
        student.status === statusFilter;

      const matchesAccommodation =
        accommodationFilter === "all" ||
        student.accommodationStatus === accommodationFilter;

      const matchesGender =
        genderFilter === "all" ||
        student.gender === genderFilter;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesAccommodation &&
        matchesGender
      );
    });
  }, [
    students,
    search,
    statusFilter,
    accommodationFilter,
    genderFilter,
  ]);

  // ------------------------------------------
  // Statistics
  // ------------------------------------------

  const stats = useMemo(
    () => ({
      // تعداد کل از اطلاعات واقعی بک‌اند
      total: totalCount,

      active: students.filter(
        (student) => student.status === "active"
      ).length,

      accommodated: students.filter(
        (student) =>
          student.accommodationStatus === "accommodated"
      ).length,

      waiting: students.filter(
        (student) =>
          student.accommodationStatus === "waiting"
      ).length,
    }),
    [students, totalCount]
  );

  // ------------------------------------------
  // Add Student
  // ------------------------------------------

  const addStudent = async (values: StudentFormValues) => {
    const created = await studentsApi.create({
      student_number: values.studentNumber,
      first_name: values.firstName,
      last_name: values.lastName,
      student_email: values.email,
      phone_number: values.phone,
    });

    // اگر صفحه اول هستیم، دانشجوی جدید را نمایش بده
    if (page === 1) {
      setStudents((previous) => [
        mapStudent(created),
        ...previous,
      ].slice(0, pageSize));
    }

    setTotalCount((previous) => previous + 1);

    // اگر صفحه اول نیستیم، اطلاعات همان صفحه را مجدداً بگیر
    if (page !== 1) {
      await refresh();
    }
  };

  // ------------------------------------------
  // Update Student
  // ------------------------------------------

  const updateStudent = async () => {
    throw new Error(
      "ویرایش دانشجو در API فعلی Backend تعریف نشده است."
    );
  };

  // ------------------------------------------
  // Return
  // ------------------------------------------

  return {
    // Data
    students,
    filteredStudents,
    stats,

    // Loading / Error
    loading,
    error,

    // Refresh
    refresh,

    // Search
    search,
    setSearch,

    // Filters
    statusFilter,
    setStatusFilter,

    accommodationFilter,
    setAccommodationFilter,

    genderFilter,
    setGenderFilter,

    // Pagination
    page,
    pageSize,
    totalCount,
    totalPages,
    nextPage,
    previousPage,

    goToPage,
    goToNextPage,
    goToPreviousPage,

    // Actions
    addStudent,
    updateStudent,
  };
}
