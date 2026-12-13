
import type {
  ChatMessagesResponse,
  ChatRoomInfoResponse,
  SendMessagePayload,
  ChatMessage,
} from "../types/chat.types";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "";

class ChatApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ChatApiError";
    this.status = status;
  }
}

function getCookie(name: string): string | null {
  if (typeof document === "undefined") return null;

  const cookie = document.cookie
    .split("; ")
    .find((item) => item.startsWith(`${name}=`));

  return cookie
    ? decodeURIComponent(cookie.split("=")[1])
    : null;
}

async function request<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const method = options.method ?? "GET";
  const csrfToken = getCookie("csrftoken");

  const headers = new Headers(options.headers);

  headers.set("Accept", "application/json");

  if (options.body) {
    headers.set("Content-Type", "application/json");
  }

  if (method !== "GET" && csrfToken) {
    headers.set("X-CSRFToken", csrfToken);
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    method,
    headers,
    credentials: "include",
  });

  if (!response.ok) {
    let message = "خطا در ارتباط با سرور";

    try {
      const data = await response.json();
      message = data.detail ?? data.message ?? message;
    } catch {
      // پاسخ سرور JSON نیست.
    }

    throw new ChatApiError(message, response.status);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

export const chatApi = {
  getRoomInfo() {
    return request<ChatRoomInfoResponse>(
      "/api/me/room/chat/",
    );
  },

  getMessages(cursor?: string | null, limit = 30) {
    const params = new URLSearchParams({
      limit: String(limit),
    });

    if (cursor) {
      params.set("cursor", cursor);
    }

    return request<ChatMessagesResponse>(
      `/api/me/room/chat/messages/?${params.toString()}`,
    );
  },

  sendMessage(payload: SendMessagePayload) {
    return request<ChatMessage>(
      "/api/me/room/chat/messages/",
      {
        method: "POST",
        body: JSON.stringify(payload),
      },
    );
  },
};

export { ChatApiError };
