import { useMemo, useState } from "react";
import { configurations } from "../data/configurations";
import { createBeds } from "../data/createBeds";
import { statusInfo } from "../data/statusInfo";
import type { Bed, RoomDetailTab } from "../types/types";

export function useRoomDetail(initialConfig = "bunk8") {
  const [configurationId, setConfigurationId] = useState(initialConfig);
  const [selected, setSelected] = useState(2);
  const [zoom, setZoom] = useState(1);
  const [reservedIds, setReservedIds] = useState<number[]>([]);
  const [saved, setSaved] = useState(false);
  const [tab, setTab] = useState<RoomDetailTab>("overview");
  const [dialog, setDialog] = useState<"none" | "student" | "confirm">("none");

  const configuration = useMemo(
    () => configurations.find((c) => c.id === configurationId) ?? configurations[0],
    [configurationId],
  );

  const beds: Bed[] = useMemo(
    () =>
      createBeds(configuration.capacity).map((bed) =>
        reservedIds.includes(bed.id)
          ? { ...bed, status: "pending" as const, ...statusInfo.pending }
          : bed,
      ),
    [configuration.capacity, reservedIds],
  );

  const selectedBed = beds.find((b) => b.id === selected) ?? beds[0];
  const reserved = reservedIds.includes(selected);

  const handleSelect = (bed: Bed) => {
    setSelected(bed.id);
    setDialog("student");
  };

  const openConfirm = () => setDialog("confirm");
  const closeDialog = () => setDialog("none");
  const confirmReservation = () => {
    setReservedIds((prev) => [...prev, selected]);
    setDialog("none");
  };

  return {
    configuration,
    configurationId,
    setConfigurationId,
    beds,
    selected,
    selectedBed,
    reserved,
    zoom,
    setZoom,
    saved,
    setSaved,
    tab,
    setTab,
    dialog,
    openConfirm,
    closeDialog,
    handleSelect,
    confirmReservation,
  };
}