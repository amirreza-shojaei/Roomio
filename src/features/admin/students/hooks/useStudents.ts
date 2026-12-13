
"use client";

import { useMemo, useState } from "react";

import { initialStudents } from "../data/mock-students";

import type {
  Student,
  StudentStatus,
  AccommodationStatus,
  StudentGender,
  StudentFormValues,
} from "../types/student.types";

export function useStudents() {
  const [students, setStudents] = useState<Student[]>(
    initialStudents,
  );

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] =
    useState<StudentStatus | "all">("all");

  const [accommodationFilter, setAccommodationFilter] =
    useState<AccommodationStatus | "all">("all");

  const [genderFilter, setGenderFilter] =
    useState<StudentGender | "all">("all");

  const filteredStudents = useMemo(() => {
    const query = search.trim().toLowerCase();

    return students.filter((student) => {
      const fullName =
        `${student.firstName} ${student.lastName}`.toLowerCase();

      const matchesSearch =
        !query ||
        fullName.includes(query) ||
        student.studentNumber.includes(query) ||
        student.phone.includes(query);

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

  const stats = useMemo(() => ({
    total: students.length,

    active: students.filter(
      (student) => student.status === "active",
    ).length,

    accommodated: students.filter(
      (student) =>
        student.accommodationStatus === "accommodated",
    ).length,

    waiting: students.filter(
      (student) =>
        student.accommodationStatus === "waiting",
    ).length,
  }), [students]);

   const addStudent = (values: StudentFormValues) => {
  const newStudent: Student = {
    ...values,
    id: crypto.randomUUID(),
    accommodationStatus: "not-accommodated",
    createdAt: new Date().toISOString().slice(0, 10),
  };

  setStudents((prev) => [newStudent, ...prev]);
};

const updateStudent = (
  id: string,
  values: StudentFormValues,
) => {
  setStudents((prev) =>
    prev.map((student) =>
      student.id === id
        ? { ...student, ...values }
        : student,
    ),
  );
};

  return {
    students,
    filteredStudents,
    stats,

    search,
    setSearch,

    statusFilter,
    setStatusFilter,

    accommodationFilter,
    setAccommodationFilter,

    genderFilter,
    setGenderFilter,

    addStudent,
updateStudent,
  };
}
