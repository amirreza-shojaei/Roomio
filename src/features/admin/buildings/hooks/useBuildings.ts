
"use client";

import { useMemo, useState } from "react";

import {
  initialBuildings,
  initialRooms,
} from "../data/mock-buildings";

import type {
  Building,
  BuildingFormValues,
  Room,
  RoomFormValues,
} from "../types/building.types";

import { filterRooms, getBuildingStats } from "../utils/building.helpers";

export function useBuildings() {
  const [buildings, setBuildings] = useState<Building[]>(initialBuildings);
  const [rooms, setRooms] = useState<Room[]>(initialRooms);

  const [selectedBuildingId, setSelectedBuildingId] = useState(
    initialBuildings[0]?.id ?? "",
  );

  const [search, setSearch] = useState("");
  const [floorFilter, setFloorFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const [showBuildingDialog, setShowBuildingDialog] = useState(false);
  const [showRoomDialog, setShowRoomDialog] = useState(false);

  const [editingBuilding, setEditingBuilding] = useState<Building | null>(null);
  const [editingRoom, setEditingRoom] = useState<Room | null>(null);

  const [notice, setNotice] = useState("");

  const selectedBuilding = useMemo(
    () =>
      buildings.find((building) => building.id === selectedBuildingId) ??
      null,
    [buildings, selectedBuildingId],
  );

  const buildingRooms = useMemo(
    () => rooms.filter((room) => room.buildingId === selectedBuildingId),
    [rooms, selectedBuildingId],
  );

  const filteredRooms = useMemo(
    () => filterRooms(buildingRooms, search, floorFilter, statusFilter),
    [buildingRooms, search, floorFilter, statusFilter],
  );

  const stats = useMemo(
    () => getBuildingStats(buildingRooms),
    [buildingRooms],
  );

  function showMessage(message: string) {
    setNotice(message);

    window.setTimeout(() => {
      setNotice("");
    }, 3000);
  }

  function selectBuilding(buildingId: string) {
    setSelectedBuildingId(buildingId);
    setSearch("");
    setFloorFilter("all");
    setStatusFilter("all");
  }

  function openCreateBuilding() {
    setEditingBuilding(null);
    setShowBuildingDialog(true);
  }

  function openEditBuilding(building: Building) {
    setEditingBuilding(building);
    setShowBuildingDialog(true);
  }

  function closeBuildingDialog() {
    setShowBuildingDialog(false);
    setEditingBuilding(null);
  }

  function saveBuilding(values: BuildingFormValues) {
    const duplicateCode = buildings.some(
      (building) =>
        building.code.toLowerCase() === values.code.trim().toLowerCase() &&
        building.id !== editingBuilding?.id,
    );

    if (duplicateCode) {
      showMessage("کد ساختمان قبلاً ثبت شده است.");
      return;
    }

    if (editingBuilding) {
      setBuildings((current) =>
        current.map((building) =>
          building.id === editingBuilding.id
            ? { ...building, ...values }
            : building,
        ),
      );

      showMessage("اطلاعات ساختمان ویرایش شد.");
    } else {
      const newBuilding: Building = {
        id: crypto.randomUUID(),
        ...values,
        status: "active",
      };

      setBuildings((current) => [...current, newBuilding]);
      setSelectedBuildingId(newBuilding.id);

      showMessage("ساختمان جدید ثبت شد.");
    }

    closeBuildingDialog();
  }

  function deleteBuilding(building: Building) {
    const hasRooms = rooms.some(
      (room) => room.buildingId === building.id,
    );

    if (hasRooms) {
      showMessage(
        "ابتدا اتاق‌های این ساختمان را حذف کنید یا به وضعیت دیگری منتقل کنید.",
      );
      return;
    }

    if (!window.confirm(`آیا از حذف ${building.name} مطمئن هستید؟`)) {
      return;
    }

    const remaining = buildings.filter(
      (item) => item.id !== building.id,
    );

    setBuildings(remaining);

    if (selectedBuildingId === building.id) {
      setSelectedBuildingId(remaining[0]?.id ?? "");
    }

    showMessage("ساختمان حذف شد.");
  }

  function openCreateRoom() {
    if (!selectedBuilding) return;

    setEditingRoom(null);
    setShowRoomDialog(true);
  }

  function openEditRoom(room: Room) {
    setEditingRoom(room);
    setShowRoomDialog(true);
  }

  function closeRoomDialog() {
    setShowRoomDialog(false);
    setEditingRoom(null);
  }

  function saveRoom(values: RoomFormValues) {
    if (!selectedBuilding) return;

    const duplicateNumber = rooms.some(
      (room) =>
        room.buildingId === selectedBuilding.id &&
        room.number.toLowerCase() === values.number.trim().toLowerCase() &&
        room.id !== editingRoom?.id,
    );

    if (duplicateNumber) {
      showMessage("این شماره اتاق قبلاً در ساختمان ثبت شده است.");
      return;
    }

    if (editingRoom) {
      if (values.capacity < editingRoom.occupied) {
        showMessage(
          "ظرفیت اتاق نمی‌تواند کمتر از تعداد تخت‌های اشغال‌شده باشد.",
        );
        return;
      }

      setRooms((current) =>
        current.map((room) => {
          if (room.id !== editingRoom.id) return room;

          const nextStatus =
            room.occupied >= values.capacity
              ? "full"
              : values.status === "full"
                ? "available"
                : values.status;

          return {
            ...room,
            number: values.number.trim(),
            floor: values.floor,
            capacity: values.capacity,
            facilities: values.facilities,
            description: values.description,
            status: nextStatus,
            area:values.area
          };
        }),
      );

      showMessage("اطلاعات اتاق ویرایش شد.");
    } else {
      const newRoom: Room = {
        id: crypto.randomUUID(),
        buildingId: selectedBuilding.id,
        number: values.number.trim(),
        floor: values.floor,
        area:values.area,
        capacity: values.capacity,
        occupied: 0,
        facilities: values.facilities,
        description: values.description,
        status: values.status === "full" ? "available" : values.status,
      };

      setRooms((current) => [...current, newRoom]);

      showMessage("اتاق جدید ثبت شد.");
    }

    closeRoomDialog();
  }

  function deleteRoom(room: Room) {
    if (room.occupied > 0) {
      showMessage("اتاق دارای ساکن است و فعلاً قابل حذف نیست.");
      return;
    }

    if (!window.confirm(`آیا اتاق ${room.number} حذف شود؟`)) {
      return;
    }

    setRooms((current) =>
      current.filter((item) => item.id !== room.id),
    );

    showMessage("اتاق حذف شد.");
  }

  return {
    buildings,
    rooms,
    selectedBuilding,
    selectedBuildingId,
    buildingRooms,
    filteredRooms,
    stats,

    search,
    setSearch,
    floorFilter,
    setFloorFilter,
    statusFilter,
    setStatusFilter,

    showBuildingDialog,
    showRoomDialog,
    editingBuilding,
    editingRoom,
    notice,
    setNotice,

    selectBuilding,
    openCreateBuilding,
    openEditBuilding,
    closeBuildingDialog,
    saveBuilding,
    deleteBuilding,

    openCreateRoom,
    openEditRoom,
    closeRoomDialog,
    saveRoom,
    deleteRoom,
  };
}
