
"use client";

import { useMemo, useState } from "react";

import { initialReservations } from "../data/mock-reservations";

import type {
  Reservation,
  ReservationFilters,
  ReservationStatus,
} from "../types/reservation.types";

export function useReservations() {
  const [reservations, setReservations] =
    useState<Reservation[]>(initialReservations);

  const [filters, setFilters] = useState<ReservationFilters>({
    search: "",
    status: "all",
    compatibility: "all",
  });

  const [selectedReservation, setSelectedReservation] =
    useState<Reservation | null>(null);

  const [notice, setNotice] = useState("");

  const filteredReservations = useMemo(() => {
    return reservations.filter((reservation) => {
      const search = filters.search.trim().toLowerCase();

      const studentName =
        `${reservation.student.firstName} ${reservation.student.lastName}`;

      const matchesSearch =
        !search ||
        studentName.toLowerCase().includes(search) ||
        reservation.student.studentNumber.includes(search) ||
        reservation.trackingCode.toLowerCase().includes(search) ||
        reservation.room.roomNumber.includes(search);

      const matchesStatus =
        filters.status === "all" ||
        reservation.status === filters.status;

      const matchesCompatibility =
        filters.compatibility === "all" ||
        reservation.compatibility.level === filters.compatibility;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesCompatibility
      );
    });
  }, [reservations, filters]);

  const stats = useMemo(() => {
    return {
      total: reservations.length,
      pending: reservations.filter(
        (item) => item.status === "pending",
      ).length,
      approved: reservations.filter(
        (item) => item.status === "approved",
      ).length,
      rejected: reservations.filter(
        (item) => item.status === "rejected",
      ).length,
    };
  }, [reservations]);

  function updateFilters(values: Partial<ReservationFilters>) {
    setFilters((current) => ({
      ...current,
      ...values,
    }));
  }

  function showNotice(message: string) {
    setNotice(message);
  }

  function openDetails(reservation: Reservation) {
    setSelectedReservation(reservation);
  }

  function closeDetails() {
    setSelectedReservation(null);
  }

  function decideReservation(
    reservationId: number,
    decision: "approved" | "rejected",
    rejectionReason?: string,
  ) {
    const reservation = reservations.find(
      (item) => item.id === reservationId,
    );

    if (!reservation || reservation.status !== "pending") {
      showNotice("این درخواست دیگر در وضعیت انتظار بررسی نیست.");
      return false;
    }

    if (decision === "rejected" && !rejectionReason?.trim()) {
      showNotice("برای رد درخواست، دلیل رد را وارد کنید.");
      return false;
    }

    if (decision === "approved") {
      const room = reservation.room;

      const alreadyApproved = reservations.filter(
        (item) =>
          item.id !== reservationId &&
          item.room.id === room.id &&
          item.status === "approved",
      ).length;

      if (alreadyApproved >= room.availableBeds) {
        showNotice("ظرفیت قابل رزرو این اتاق تکمیل شده است.");
        return false;
      }
    }

    setReservations((current) =>
      current.map((item) =>
        item.id === reservationId
          ? {
              ...item,
              status: decision,
              reviewedAt: new Date().toISOString(),
              rejectionReason:
                decision === "rejected"
                  ? rejectionReason?.trim() ?? null
                  : null,
            }
          : item,
      ),
    );

    setSelectedReservation(null);

    showNotice(
      decision === "approved"
        ? "درخواست رزرو با موفقیت تأیید شد."
        : "درخواست رزرو رد شد.",
    );

    return true;
  }

  function cancelReservation(reservationId: number) {
    setReservations((current) =>
      current.map((item) =>
        item.id === reservationId && item.status === "pending"
          ? {
              ...item,
              status: "cancelled" as ReservationStatus,
            }
          : item,
      ),
    );

    showNotice("درخواست لغو شد.");
  }

  return {
    reservations,
    filteredReservations,
    filters,
    stats,
    selectedReservation,
    notice,

    setNotice,
    updateFilters,
    openDetails,
    closeDetails,
    decideReservation,
    cancelReservation,
  };
}
