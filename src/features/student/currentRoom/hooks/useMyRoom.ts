"use client";

import { useMemo, useState } from "react";
import { currentRoom } from "../data/currentRoom";
import { roommates } from "../data/roommates";
import { roommateReviews } from "../data/roommateReviews";
import type { Bed } from "../../rooms/detail/types/types";
import type { CurrentDialog, Roommate } from "../types/types";

// تبدیل Roommate به Bed تا بتوانیم StudentProfile مشترک را reuse کنیم
function roommateToBed(r: Roommate): Bed {
  return {
    id: r.id,
    status: "occupied",
    label: r.bed,
    name: r.name,
    major: r.major,
    photo: r.photo,
    color: "#7195c1",
  };
}

export function useMyRoom() {
  const [dialog, setDialog] = useState<CurrentDialog>(null);
  const [roomRating, setRoomRating] = useState(0);
  const [roomComment, setRoomComment] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [toast, setToast] = useState("");

  const notify = (message: string) => {
    setToast(message);
    setDialog(null);
    window.setTimeout(() => setToast(""), 2600);
  };

  const reviewsForRoommate = (roommateId: number) =>
    roommateReviews.filter((r) => r.roommateId === roommateId);

  const selectedBed: Bed | null = useMemo(() => {
    if (!dialog || !("roommate" in dialog)) return null;
    return roommateToBed(dialog.roommate);
  }, [dialog]);

  return {
    currentRoom,
    roommates,
    dialog,
    setDialog,
    selectedBed,
    reviewsForRoommate,
    roomRating,
    setRoomRating,
    roomComment,
    setRoomComment,
    submitted,
    setSubmitted,
    toast,
    notify,
  };
}
