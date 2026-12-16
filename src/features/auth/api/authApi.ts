import { apiClient } from "@/src/lib/api/client";
import type {
  ChangePasswordPayload,
  ChangePasswordResponse,
  LoginPayload,
  LoginResponse,
  MeResponse,
} from "../types/auth.types";
import { resolveLoginIdentity } from "../lib/role";

export const authApi = {
  login(payload: LoginPayload) {
    const identity = resolveLoginIdentity(payload.identity);

    return apiClient<LoginResponse>("/accounts/api/v1/login/", {
      method: "POST",
      body: {
        ...identity,
        password: payload.password,
      },
      skipAuth: true,
      skipRefresh: true,
    });
  },

  me() {
    return apiClient<MeResponse>("/accounts/api/v1/me/", {
      method: "GET",
    });
  },

  changePassword(payload: ChangePasswordPayload) {
    return apiClient<ChangePasswordResponse>("/accounts/api/v1/change-password/", {
      method: "POST",
      body: {
        current_password: payload.currentPassword,
        new_password: payload.newPassword,
        confirm_password: payload.confirmPassword,
      },
    });
  },
};
