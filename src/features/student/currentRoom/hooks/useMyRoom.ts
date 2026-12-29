// src/features/student/myRoom/hooks/useMyRoom.ts
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import { currentRoomApi } from "../api/currentRoomApi";
import type { Bed } from "../../rooms/detail/types/types";
import type {
  CurrentDialog,
  CurrentRoomInfo,
  CurrentRoomResponse,
  Roommate,
  RoommateReview,
} from "../types/types";
import { toPersianNumber } from "../../rooms/utils/room.utils";

type RawRoommate = {
  id: number;
  firstName?: string;
  lastName?: string;
  fullName?: string;
  studentNumber?: string;
  major?: string;
  degree?: string;
  entryYear?: number;
  description?: string;
  profileImage?: string | null;
  bed?: { id: number; number?: string; label?: string };
  reservation?: { id: number; startDate?: string; endDate?: string | null };
  lifestyle?: {
    sleepSchedule?: string;
    cleanlinessSensitivity?: number;
    noiseTolerance?: number;
    studyHabits?: string;
    socialLevel?: number;
    guestPolicy?: string;
    smokingHabit?: string;
    sensitivities?: string[];
    interests?: string[];
  };
  compatibilityPercent?: number;
  compatibilityReason?: string;
  reviewStats?: { averageRating?: number; totalReviews?: number };
  reviews?: unknown[];
};

function mapRoommate(raw: RawRoommate): Roommate {
  const fullName =
    raw.fullName || `${raw.firstName ?? ""} ${raw.lastName ?? ""}`.trim();

  const lifestyle = raw.lifestyle ?? {};

  return {
    id: raw.id,
    name: fullName,
    major: raw.major ?? "",
    year: raw.entryYear ? `ورودی ${toPersianNumber(raw.entryYear)}` : "",
    photo: raw.profileImage ?? "",
    compatibility: raw.compatibilityPercent ?? 0,
    bed: raw.bed?.label ?? raw.bed?.number ?? "",
    traits: lifestyle.interests ?? [],
    online: false,
    bio: raw.description ?? "",
    lifestyle: {
      sleep: lifestyle.sleepSchedule ?? "",
      cleanliness:
        lifestyle.cleanlinessSensitivity != null
          ? `${toPersianNumber(lifestyle.cleanlinessSensitivity)} از ۵`
          : "",
      study: lifestyle.studyHabits ?? "",
      social:
        lifestyle.socialLevel != null
          ? `${toPersianNumber(lifestyle.socialLevel)} از ۵`
          : "",
    },
    reviewScore: raw.reviewStats?.averageRating ?? 0,
  };
}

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

const EMPTY_ROOM: CurrentRoomInfo = {
  roomNumber: "",
  building: "",
  floor: "",
  side: "",
  campus: "",
  ownBed: "",
  ownBedNote: "",
  staySince: "",
  stayDays: 0,
  averageRating: 0,
};

export function useMyRoom() {
  const [data, setData] = useState<CurrentRoomResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [dialog, setDialog] = useState<CurrentDialog>(null);
  const [roomRating, setRoomRating] = useState(0);
  const [roomComment, setRoomComment] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [toast, setToast] = useState("");

  const refresh = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await currentRoomApi.currentRoom();
      setData(response);
    } catch (e) {
      const message =
        e instanceof Error
          ? e.message
          : "دریافت اطلاعات اتاق فعلی ناموفق بود.";

      setError(message);
      throw e;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    const loadCurrentRoom = async () => {
      try {
        const response = await currentRoomApi.currentRoom();

        if (!active) return;

        setData(response);
        setError("");
      } catch (e) {
        if (!active) return;

        setError(
          e instanceof Error
            ? e.message
            : "دریافت اطلاعات اتاق فعلی ناموفق بود.",
        );
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    void loadCurrentRoom();

    return () => {
      active = false;
    };
  }, []);

  const currentRoom: CurrentRoomInfo = useMemo(() => {
    if (!data) return EMPTY_ROOM;
    const { currentRoom: cr, myBed, stay, room_rating } = data;
    return {
      roomNumber: cr.roomNumber,
      building: cr.buildingName,
      floor: cr.floorLabel,
      side: cr.side,
      campus: cr.campus,
      ownBed: myBed.number,
      ownBedNote: myBed.description,
      staySince: stay.started_on,
      stayDays: stay.days,
      averageRating: room_rating.average,
    };
  }, [data]);

  const roommates: Roommate[] = useMemo(() => {
    if (!data?.roommates) return [];
    return (data.roommates as RawRoommate[]).map(mapRoommate);
  }, [data]);

  const notify = useCallback((message: string) => {
    setToast(message);
    setDialog(null);
    window.setTimeout(() => setToast(""), 2600);
  }, []);

  const reviewsForRoommate = useCallback(
    (_roommateId: number): RoommateReview[] => [],
    [],
  );

  const selectedBed: Bed | null = useMemo(() => {
    if (!dialog || !("roommate" in dialog)) return null;
    return roommateToBed(dialog.roommate);
  }, [dialog]);

  return {
    currentRoom,
    roommates,
    loading,
    error,
    refresh,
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