
"use client";

import { useState } from "react";

import { initialAdminProfile } from "../data/adminProfile.mock";

import type {
  AdminProfile,
  AdminProfileUpdate,
} from "../types/adminProfile.types";

export function useAdminProfile() {
  const [profile, setProfile] = useState<AdminProfile>(
    initialAdminProfile,
  );

  const [isEditing, setIsEditing] = useState(false);

  function updateProfile(values: AdminProfileUpdate) {
    setProfile((current) => ({
      ...current,
      ...values,
    }));

    setIsEditing(false);
  }

  function updateAvatar(avatar: string | null) {
    setProfile((current) => ({
      ...current,
      avatar,
    }));
  }

  return {
    profile,
    isEditing,
    setIsEditing,
    updateProfile,
    updateAvatar,
  };
}
