
import type {
  ChatConnectionStatus,
  ChatSocketEvent,
} from "../types/chat.types";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "";

const WS_BASE_URL =
  process.env.NEXT_PUBLIC_WS_BASE_URL ?? "";

function getWebSocketUrl(): string {
  if (WS_BASE_URL) {
    return `${WS_BASE_URL}/ws/me/room/chat/`;
  }

  if (API_BASE_URL) {
    const url = new URL(API_BASE_URL);
    const protocol =
      url.protocol === "https:" ? "wss:" : "ws:";

    return `${protocol}//${url.host}/ws/me/room/chat/`;
  }

  const protocol =
    window.location.protocol === "https:" ? "wss:" : "ws:";

  return `${protocol}//${window.location.host}/ws/me/room/chat/`;
}

export class ChatSocket {
  private socket: WebSocket | null = null;

  connect(
    onEvent: (event: ChatSocketEvent) => void,
    onStatusChange: (status: ChatConnectionStatus) => void,
  ) {
    this.disconnect();
    onStatusChange("connecting");

    try {
      this.socket = new WebSocket(getWebSocketUrl());

      this.socket.onopen = () => {
        onStatusChange("connected");
      };

      this.socket.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data) as ChatSocketEvent;
          onEvent(data);
        } catch {
          console.error("Invalid chat WebSocket event");
        }
      };

      this.socket.onclose = () => {
        onStatusChange("disconnected");
      };

      this.socket.onerror = () => {
        onStatusChange("error");
      };
    } catch {
      onStatusChange("error");
    }
  }

  disconnect() {
    if (!this.socket) return;

    this.socket.onopen = null;
    this.socket.onmessage = null;
    this.socket.onclose = null;
    this.socket.onerror = null;

    this.socket.close();
    this.socket = null;
  }
}
