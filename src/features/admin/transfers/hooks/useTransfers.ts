
"use client";

import { useMemo, useState } from "react";

import { mockTransfers } from "../data/transfer.mock";

import type {
  TransferRequest,
  TransferStatus,
} from "../types/transfer.types";

export default function useTransfers() {
  const [transfers, setTransfers] =
    useState<TransferRequest[]>(mockTransfers);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] =
    useState<TransferStatus | "all">("all");

  const [selectedTransfer, setSelectedTransfer] =
    useState<TransferRequest | null>(null);

  const filteredTransfers = useMemo(() => {
    return transfers.filter((transfer) => {
      const searchValue = search.trim().toLowerCase();

      const matchesSearch =
        !searchValue ||
        transfer.student.name.toLowerCase().includes(searchValue) ||
        transfer.student.studentNumber.includes(searchValue) ||
        transfer.currentRoom.roomNumber.includes(searchValue) ||
        transfer.targetRoom.roomNumber.includes(searchValue);

      const matchesStatus =
        statusFilter === "all" ||
        transfer.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [transfers, search, statusFilter]);

  const stats = useMemo(() => ({
    total: transfers.length,
    pending: transfers.filter(
      (item) => item.status === "pending"
    ).length,
    approved: transfers.filter(
      (item) => item.status === "approved"
    ).length,
    rejected: transfers.filter(
      (item) => item.status === "rejected"
    ).length,
  }), [transfers]);

  function updateTransferStatus(
    id: number,
    status: TransferStatus,
    adminNote: string,
  ) {
    const reviewedAt = Date.now();

    setTransfers((previous) =>
      previous.map((item) =>
        item.id === id
          ? {
              ...item,
              status,
              adminNote,
              reviewedAt,
            }
          : item
      )
    );

    setSelectedTransfer((previous) =>
      previous?.id === id
        ? {
            ...previous,
            status,
            adminNote,
            reviewedAt,
          }
        : previous
    );
  }

  return {
    transfers,
    filteredTransfers,
    stats,

    search,
    setSearch,

    statusFilter,
    setStatusFilter,

    selectedTransfer,
    setSelectedTransfer,

    updateTransferStatus,
  };
}
