
"use client";

import { useState } from "react";
import { useStudents } from "../hooks/useStudents";

import type { Student } from "../types/student.types";

import StudentsHeader from "./studentsHeader";
import StudentsStats from "./studentsStats";
import StudentFilters from "./studentFilters";
import StudentsTable from "./studentsTable";
import StudentFormDialog from "./studentFormDialog";
import type { StudentFormValues } from "../types/student.types";

export default function StudentsPage() {
const {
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
} = useStudents();

  const [selectedStudent, setSelectedStudent] =
    useState<Student | null>(null);

  const [dialogMode, setDialogMode] =
    useState<"view" | "edit" | null>(null);

  return (
    <div className="mx-auto w-full max-w-[1600px] space-y-6">
      <StudentsHeader
        onCreate={() => {
          setSelectedStudent(null);
          setDialogMode("edit");
        }}
      />

      <StudentsStats stats={stats} />

      <section className="overflow-hidden rounded-2xl border border-border bg-card">
        <StudentFilters
          search={search}
          statusFilter={statusFilter}
          accommodationFilter={accommodationFilter}
          genderFilter={genderFilter}
          onSearchChange={setSearch}
          onStatusChange={setStatusFilter}
          onAccommodationChange={setAccommodationFilter}
          onGenderChange={setGenderFilter}
        />

        <div className="flex items-center justify-between px-5 py-4">
          <h2 className="font-semibold text-foreground">
            فهرست دانشجویان
          </h2>
          <span className="text-xs text-muted-foreground">
            {filteredStudents.length.toLocaleString("fa-IR")} دانشجو
          </span>
        </div>

        <StudentsTable
          students={filteredStudents}
          onView={(student) => {
            setSelectedStudent(student);
            setDialogMode("view");
          }}
          onEdit={(student) => {
            setSelectedStudent(student);
            setDialogMode("edit");
          }}
        />
      </section>
{dialogMode === "edit" && (
  <StudentFormDialog
    key={selectedStudent?.id ?? "new-student"}
    student={selectedStudent}
    onClose={() => {
      setDialogMode(null);
      setSelectedStudent(null);
    }}
    onSubmit={(values: StudentFormValues) => {
      if (selectedStudent) {
        updateStudent(selectedStudent.id, values);
      } else {
        addStudent(values);
      }

      setDialogMode(null);
      setSelectedStudent(null);
    }}
  />
)}

{dialogMode === "view" && selectedStudent && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
    <div
      dir="rtl"
      className="w-full max-w-md rounded-2xl border border-border bg-card p-6"
    >
      <h2 className="text-lg font-bold text-foreground">
        اطلاعات دانشجو
      </h2>

      <div className="mt-5 space-y-3 text-sm text-foreground">
        <p>نام: {selectedStudent.firstName} {selectedStudent.lastName}</p>
        <p>شماره دانشجویی: {selectedStudent.studentNumber}</p>
        <p>ایمیل: {selectedStudent.email}</p>
        <p>شماره تماس: {selectedStudent.phone}</p>
        <p>رشته: {selectedStudent.major}</p>
        <p>مقطع: {selectedStudent.degree}</p>
      </div>

      <button
        type="button"
        onClick={() => {
          setDialogMode(null);
          setSelectedStudent(null);
        }}
        className="mt-6 h-10 w-full rounded-xl bg-primary text-sm font-medium text-white"
      >
        بستن
      </button>
    </div>
  </div>
)}
    </div>
  );
}
