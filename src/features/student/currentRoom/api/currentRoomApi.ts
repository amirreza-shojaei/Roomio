import { CURRENTROOM_ENDPOINTS } from "./constants";
import { apiClient } from "@/src/lib/api/client";

import type {
  CurrentRoomResponse,

} from "../types/types";

export const currentRoomApi = {


  async currentRoom(): Promise<CurrentRoomResponse> {
    const { data } = await apiClient.get<CurrentRoomResponse>(
      CURRENTROOM_ENDPOINTS.currentRoom,
    );

    if (!data || !data.currentRoom || !data.myBed) {
      throw new Error("ساختار پاسخ اتاق فعلی معتبر نیست.");
    }

    return data;
  },


};