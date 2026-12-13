
"use client";

import { ArrowLeftRight } from "lucide-react";

import useTransfers from "../hooks/useTransfers";

import TransferStats from "./transferStats";
import TransferFilters from "./transferFilters";
import TransferList from "./transferList";
import TransferDetailsDialog from "./transferDetailsDialog";

export default function TransfersPage() {
  const {
    filteredTransfers,
    stats,
    search,
    setSearch,
    statusFilter,
    setStatusFilter,
    selectedTransfer,
    setSelectedTransfer,
    updateTransferStatus,
  } = useTransfers();

  return (
    <div className="mx-auto w-full max-w-[1600px] space-y-6">
      <header>
        <span className="text-xs font-medium text-primary">
          مدیریت درخواست‌ها
        </span>

        <h1 className="mt-2 text-2xl font-bold text-foreground">
          درخواست‌های جابه‌جایی
        </h1>

        <p className="mt-2 text-sm text-muted-foreground">
          درخواست‌های تغییر اتاق دانشجویان را بررسی و مدیریت کنید.
        </p>
      </header>

      <TransferStats stats={stats} />

      <section className="overflow-hidden rounded-2xl border border-border bg-card">
        <TransferFilters
          search={search}
          statusFilter={statusFilter}
          onSearchChange={setSearch}
          onStatusChange={setStatusFilter}
        />

        <div className="border-t border-border p-4">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold text-foreground">
              فهرست درخواست‌ها
            </h2>

            <span className="text-xs text-muted-foreground">
              {filteredTransfers.length} درخواست
            </span>
          </div>

          <TransferList
            transfers={filteredTransfers}
            onView={setSelectedTransfer}
          />
        </div>
      </section>

      {selectedTransfer && (
        <TransferDetailsDialog
          transfer={selectedTransfer}
          onClose={() => setSelectedTransfer(null)}
          onStatusChange={updateTransferStatus}
        />
      )}
    </div>
  );
}
