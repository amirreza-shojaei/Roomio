"use client";

import { useMemo, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";

import { RoomHeader } from "./components/roomHeader";
import { RoomViewer } from "./components/roomViewer";
import { BedPicker } from "./components/bedPicker";
import { RoomFacts } from "./components/roomFacts";
import { RoomAbout } from "./components/roomAbout";
import { RoomReviews } from "./components/roomReviews";
import { RoomDialog } from "./components/roomDialog";
import { StudentProfile } from "./components/studentProfile";
import { BedConfirm } from "./components/bedConfirm";
import { NewTransferRequestDialog } from "./components/newTransferRequestDialog";

import { useRoomDetail } from "./hooks/useRoomDetails";
import { configurations } from "./data/configurations";

import { mockRooms } from "../data/mock-rooms";
import { useRequests } from "../../requests/hooks/useRequests";

import type { RoomMeta } from "./types/types";

const currentStudentLocation = {
  building: "ساختمان ابن‌سینا",
  roomNumber: "215",
  floor: 2,
  bedLabel: "تخت ۲",
};

export default function RoomDetailPage() {
  const params = useParams<{ roomId: string }>();
  const router = useRouter();
  const searchParams = useSearchParams();

  const roomInfo =
    mockRooms.find((item) => item.id === Number(params.roomId)) ??
    mockRooms[0];

  const isTransferMode =
    searchParams.get("intent") === "transfer";

  const initialConfiguration =
    configurations.find(
      (config) => config.capacity >= roomInfo.capacity,
    ) ?? configurations[0];

  const room = useRoomDetail(
    initialConfiguration.id,
    roomInfo.capacity,
    roomInfo.occupied,
  );

  const {
    requests,
    addRequest,
  } = useRequests();

  const [transferDialogOpen, setTransferDialogOpen] =
    useState(false);

  const isStudentDialog = room.dialog === "student";

  const meta: RoomMeta = {
    number: roomInfo.roomNumber,
    building: roomInfo.building,
    floor: `طبقه ${roomInfo.floor}`,
    side: "ضلع جنوبی",
    genderLabel: "ویژه دانشجویان پسر",
    campus: "خوابگاه دانشجویی پردیس مرکزی",
    rating: 4.8,
    ratingCount: 12,
    updatedAt: "امروز",
  };

  const blockedBedIds = useMemo(() => {
    return requests
      .filter(
        (request) =>
          !["rejected", "cancelled"].includes(request.status),
      )
      .filter(
        (request) =>
          request.targetLocation.roomNumber === roomInfo.roomNumber &&
          request.targetLocation.building === roomInfo.building,
      )
      .map((request) => {
        const match = request.targetLocation.bedLabel.match(/\d+/);
        return match ? Number(match[0]) : null;
      })
      .filter((id): id is number => id !== null);
  }, [requests, roomInfo.building, roomInfo.roomNumber]);

  const beds = room.beds.map((bed) =>
    blockedBedIds.includes(bed.id)
      ? {
          ...bed,
          status: "pending" as const,
          label: "درخواست در حال بررسی",
          major: "این تخت درخواست فعال دارد و امکان ثبت درخواست جدید نیست.",
        }
      : bed,
  );

  const selectedBed =
    beds.find((bed) => bed.id === room.selected) ?? beds[0];

  const handleBedSelect = (bed: (typeof beds)[number]) => {
    if (isTransferMode) {
      room.selectBed(bed);
      return;
    }

    room.handleSelect(bed);
  };

  const handleCreateRequest = (description: string) => {
    if (
      selectedBed.status !== "available" &&
      selectedBed.status !== "occupied"
    ) {
      return;
    }

    addRequest({
      targetBedStatus: selectedBed.status,
      currentLocation: currentStudentLocation,
      targetLocation: {
        building: roomInfo.building,
        roomNumber: roomInfo.roomNumber,
        floor: roomInfo.floor,
        bedLabel: `تخت ${selectedBed.id}`,
      },
      description,
    });

    setTransferDialogOpen(false);
    router.push("/requests");
  };

  return (
    <div className="content room-page mx-auto max-w-[1540px] pt-[23px]">
      <RoomHeader
        meta={meta}
        saved={room.saved}
        onToggleSave={() => room.setSaved(!room.saved)}
      />

      {isTransferMode && (
        <div className="mb-5 rounded-xl border border-primary/20 bg-primary/5 p-4">
          <h2 className="text-sm font-bold text-foreground">
            انتخاب تخت مقصد
          </h2>

          <p className="mt-1 text-xs leading-6 text-muted-foreground">
            یکی از تخت‌های قابل انتخاب را مشخص کن و سپس درخواست
            جابه‌جایی خود را ثبت کن.
          </p>
        </div>
      )}

      <div className="grid grid-cols-[minmax(0,1fr)_290px] items-stretch gap-[19px] max-[1200px]:grid-cols-[minmax(0,1fr)_265px] max-[1200px]:gap-[14px] max-[1020px]:grid-cols-1">
        <RoomViewer
          config={room.configuration}
          beds={beds}
          selected={room.selected}
          onSelect={handleBedSelect}
          zoom={room.zoom}
          setZoom={room.setZoom}
          configurations={configurations}
          configurationId={room.configurationId}
          onConfigurationChange={room.setConfigurationId}
        />

        <BedPicker
          config={room.configuration}
          beds={beds}
          selected={room.selected}
          onSelect={handleBedSelect}
          reserved={room.reserved}
          onConfirm={room.openConfirm}
          isTransferMode={isTransferMode}
          onRequestTransfer={() => setTransferDialogOpen(true)}
        />
      </div>

      <RoomFacts
        config={room.configuration}
        meta={meta}
      />

      <div className="grid grid-cols-[minmax(0,1fr)_340px] items-start gap-[18px] max-[1200px]:grid-cols-[minmax(0,1fr)_290px] max-[1200px]:gap-[14px] max-[1020px]:grid-cols-1">
        <RoomAbout
          tab={room.tab}
          setTab={room.setTab}
        />

        <RoomReviews
          tab={room.tab}
          setTab={room.setTab}
        />
      </div>

      <div className="flex items-center justify-between px-0.5 pt-[22px] text-[8px] text-[var(--muted)] max-[580px]:flex-col max-[580px]:items-start max-[580px]:gap-2.5 max-[580px]:text-[7px]">
        <span className="flex items-center gap-1.5">
          <span className="text-[#70a18b]">✓</span>
          اطلاعات این اتاق توسط مدیریت خوابگاه تأیید شده است.
        </span>

        <span>آخرین به‌روزرسانی: {meta.updatedAt}</span>
      </div>

      <RoomDialog
        open={room.dialog !== "none"}
        drawer={isStudentDialog}
        onClose={room.closeDialog}
      >
        {isStudentDialog ? (
          <StudentProfile
            bed={selectedBed}
            selectedId={room.selected}
            bunk={room.configuration.bunk}
            onClose={room.closeDialog}
          />
        ) : (
          <BedConfirm
            bed={selectedBed}
            selectedId={room.selected}
            bunk={room.configuration.bunk}
            reserved={room.reserved}
            onClose={room.closeDialog}
            onConfirm={room.confirmReservation}
          />
        )}
      </RoomDialog>

      <NewTransferRequestDialog
        open={transferDialogOpen}
        bed={selectedBed}
        roomNumber={roomInfo.roomNumber}
        building={roomInfo.building}
        onClose={() => setTransferDialogOpen(false)}
        onSubmit={handleCreateRequest}
      />
    </div>
  );
}