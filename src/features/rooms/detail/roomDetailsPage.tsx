import { RoomHeader } from "./components/roomHeader";
import { RoomViewer } from "./components/roomViewer";
import { BedPicker } from "./components/bedPicker";
import { RoomFacts } from "./components/roomFacts";
import { RoomAbout } from "./components/roomAbout";
import { RoomReviews } from "./components/roomReviews";
import { RoomDialog } from "./components/roomDialog";
import { StudentProfile } from "./components/studentProfile";
import { BedConfirm } from "./components/bedConfirm";
import { useRoomDetail } from "./hooks/useRoomDetails";
import { roomMeta } from "./data/roomMeta";
import { configurations } from "./data/configurations";

export default function RoomDetailPage() {
  const room = useRoomDetail();
  const isStudentDialog = room.dialog === "student";

  return (
    <div className="content room-page mx-auto max-w-[1540px] pt-[23px]">
      <RoomHeader
        meta={roomMeta}
        saved={room.saved}
        onToggleSave={() => room.setSaved(!room.saved)}
      />

      <div className="grid grid-cols-[minmax(0,1fr)_290px] items-stretch gap-[19px] max-[1200px]:grid-cols-[minmax(0,1fr)_265px] max-[1200px]:gap-[14px] max-[1020px]:grid-cols-1">
        <RoomViewer
          config={room.configuration}
          beds={room.beds}
          selected={room.selected}
          onSelect={room.handleSelect}
          zoom={room.zoom}
          setZoom={room.setZoom}
          configurations={configurations}
          configurationId={room.configurationId}
          onConfigurationChange={room.setConfigurationId}
        />
        <BedPicker
          config={room.configuration}
          beds={room.beds}
          selected={room.selected}
          onSelect={room.handleSelect}
          reserved={room.reserved}
          onConfirm={room.openConfirm}
        />
      </div>

      <RoomFacts config={room.configuration} meta={roomMeta} />

      <div className="grid grid-cols-[minmax(0,1fr)_340px] items-start gap-[18px] max-[1200px]:grid-cols-[minmax(0,1fr)_290px] max-[1200px]:gap-[14px] max-[1020px]:grid-cols-1">
        <RoomAbout tab={room.tab} setTab={room.setTab} />
        <RoomReviews tab={room.tab} setTab={room.setTab} />
      </div>

      <div className="flex items-center justify-between px-0.5 pt-[22px] text-[8px] text-[var(--muted)] max-[580px]:flex-col max-[580px]:items-start max-[580px]:gap-2.5 max-[580px]:text-[7px]">
        <span className="flex items-center gap-1.5">
          <span className="text-[#70a18b]">✓</span> اطلاعات این اتاق توسط مدیریت خوابگاه تأیید شده است.
        </span>
        <span>آخرین به‌روزرسانی: {roomMeta.updatedAt}</span>
      </div>

      <RoomDialog
        open={room.dialog !== "none"}
        drawer={isStudentDialog}
        onClose={room.closeDialog}
      >
        {isStudentDialog ? (
          <StudentProfile
            bed={room.selectedBed}
            selectedId={room.selected}
            bunk={room.configuration.bunk}
            onClose={room.closeDialog}
          />
        ) : (
          <BedConfirm
            bed={room.selectedBed}
            selectedId={room.selected}
            bunk={room.configuration.bunk}
            reserved={room.reserved}
            onClose={room.closeDialog}
            onConfirm={room.confirmReservation}
          />
        )}
      </RoomDialog>
    </div>
  );
}