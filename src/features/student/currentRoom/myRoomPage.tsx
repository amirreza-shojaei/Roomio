"use client";

import { useState } from "react";
import { Check } from "lucide-react";

import { RoomFacts } from "../rooms/detail/components/roomFacts";
import { RoomAbout } from "../rooms/detail/components/roomAbout";
import { RoomDialog } from "../rooms/detail/components/roomDialog";
import { StudentProfile } from "../rooms/detail/components/studentProfile";

import { MyRoomHero } from "./components/myRoomHero";
import { QuickActions } from "./components/quickActions";
import { RoommatesSection } from "./components/roommatesSection";
import { RoomRatingCard } from "./components/roomRatingCard";
import { ReviewsReceived } from "./components/reviewsReceived";
import { RoommateReviewsDialog } from "./components/roommateReviewsDialog";
import { RoommateRateDialog } from "./components/roommateRateDialog";
import { MyBedCard } from "./components/myBedCrad";

import { useMyRoom } from "./hooks/useMyRoom";
import { receivedReviews } from "./data/receivedReviews";
import { roomMeta } from "../rooms/detail/data/roomMeta";
import { configurations } from "../rooms/detail/data/configurations";
import type { RoomDetailTab } from "../rooms/detail/types/types";

export default function MyRoomPage() {
  const room = useMyRoom();
  const [tab, setTab] = useState<RoomDetailTab>("overview");

  // برای RoomFacts به config نیاز داریم (ظرفیت/مساحت). چیدمان ثابت فرض می‌شود.
  const config =
    configurations.find((c) => c.id === "bunk8") ?? configurations[0];

  const isProfile = room.dialog?.type === "profile";
  const isRoommateReviews = room.dialog?.type === "roommate-reviews";
  const isRateRoommate = room.dialog?.type === "rate-roommate";

  const roommateFromDialog =
    room.dialog && "roommate" in room.dialog ? room.dialog.roommate : null;
  if (room.loading && !isProfile) return <main className="grid min-h-64 place-items-center"><p className="text-sm text-muted-foreground">در حال دریافت اطلاعات پروفایل...</p></main>;
  return (
    <div className="mx-auto max-w-[1370px] px-4 pt-[25px] max-[500px]:px-3.5">
      <MyRoomHero info={room.currentRoom} />

      <div className="mt-[18px] grid grid-cols-[minmax(0,1fr)_275px] items-stretch gap-[18px] max-[1120px]:grid-cols-1">
        <MyBedCard info={room.currentRoom} roommates={room.roommates} />
        <QuickActions info={room.currentRoom} />
      </div>

      <RoommatesSection roommates={room.roommates} open={room.setDialog} />

      <div className="mt-[18px]">
        <RoomFacts config={config} meta={roomMeta} />
      </div>

      <div className="mt-[22px] grid grid-cols-[minmax(0,1.45fr)_minmax(280px,0.75fr)] items-stretch gap-[18px] max-[1120px]:grid-cols-1">
        <RoomAbout tab={tab} setTab={setTab} />
        <RoomRatingCard
          rating={room.roomRating}
          setRating={room.setRoomRating}
          comment={room.roomComment}
          setComment={room.setRoomComment}
          submitted={room.submitted}
          setSubmitted={room.setSubmitted}
          onSubmit={() => room.notify("امتیاز و نظر شما برای اتاق ثبت شد.")}
        />
      </div>

      <ReviewsReceived reviews={receivedReviews} />

      <footer className="flex items-center justify-between px-0.5 py-[22px] text-[8px] text-[var(--muted)] max-[500px]:flex-col max-[500px]:items-start max-[500px]:gap-2">
        <span>© ۱۴۰۵ Dormify</span>
        <span>مرکز پشتیبانی · قوانین استفاده · حریم خصوصی</span>
      </footer>

      <RoomDialog
        open={room.dialog !== null}
        drawer={isProfile}
        onClose={() => room.setDialog(null)}
      >
        {isProfile && room.selectedBed && roommateFromDialog && (
          <StudentProfile
            bed={room.selectedBed}
            selectedId={roommateFromDialog.id}
            bunk={false}
          />
        )}
        {isRoommateReviews && roommateFromDialog && (
          <RoommateReviewsDialog
            roommate={roommateFromDialog}
            reviews={room.reviewsForRoommate(roommateFromDialog.id)}
          />
        )}
        {isRateRoommate && roommateFromDialog && (
          <RoommateRateDialog
            roommate={roommateFromDialog}
            onNotify={room.notify}
          />
        )}
      </RoomDialog>

      {room.toast && (
        <div
          role="status"
          className="fixed bottom-6 left-6 z-[110] flex min-h-[42px] animate-[toast-in_0.2s_ease] items-center gap-[7px] rounded-[10px] border border-[color-mix(in_srgb,var(--success)_25%,var(--border))] bg-[var(--elevated,#fff)] px-3.5 text-[9px] text-[var(--success)] shadow-[0_12px_32px_rgba(3,30,25,0.16)]"
        >
          <Check size={16} />
          {room.toast}
        </div>
      )}
    </div>
  );
}
