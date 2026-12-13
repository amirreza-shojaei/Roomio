
"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { chatApi, ChatApiError } from "../services/chatApi";
import { ChatSocket } from "../services/chatSocket";

import type {
  ChatConnectionStatus,
  ChatMember,
  ChatMessage,
  ChatRoom,
  ChatSocketEvent,
} from "../types/chat.types";

const PAGE_SIZE = 30;

function mergeMessages(
  current: ChatMessage[],
  incoming: ChatMessage[],
): ChatMessage[] {
  const messages = new Map<number, ChatMessage>();

  for (const message of current) {
    messages.set(message.id, message);
  }

  for (const message of incoming) {
    messages.set(message.id, message);
  }

  return Array.from(messages.values()).sort(
    (a, b) =>
      new Date(a.createdAt).getTime() -
      new Date(b.createdAt).getTime(),
  );
}

function getErrorMessage(error: unknown): string {
  if (error instanceof ChatApiError) {
    return error.message;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "خطایی در ارتباط با سرور رخ داد.";
}

export function useRoomChat() {
  const socketRef = useRef<ChatSocket | null>(null);

  const [room, setRoom] = useState<ChatRoom | null>(null);
  const [members, setMembers] = useState<ChatMember[]>([]);
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const [nextCursor, setNextCursor] = useState<string | null>(null);

  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingOlder, setIsLoadingOlder] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const [connectionStatus, setConnectionStatus] =
    useState<ChatConnectionStatus>("connecting");

  const [error, setError] = useState<string | null>(null);

  const handleSocketEvent = useCallback(
    (event: ChatSocketEvent) => {
      switch (event.type) {
        case "message.created":
          setMessages((current) =>
            mergeMessages(current, [event.message]),
          );
          break;

        case "member.online":
          setMembers((current) =>
            current.map((member) =>
              member.id === event.memberId
                ? { ...member, isOnline: true }
                : member,
            ),
          );
          break;

        case "member.offline":
          setMembers((current) =>
            current.map((member) =>
              member.id === event.memberId
                ? { ...member, isOnline: false }
                : member,
            ),
          );
          break;

        case "error":
          setError(event.message);
          break;
      }
    },
    [],
  );

  useEffect(() => {
    let isActive = true;

    const socket = new ChatSocket();
    socketRef.current = socket;

    async function initialize() {
      setIsLoading(true);
      setError(null);

      try {
        const [roomResponse, messagesResponse] = await Promise.all([
          chatApi.getRoomInfo(),
          chatApi.getMessages(null, PAGE_SIZE),
        ]);

        if (!isActive) return;

        setRoom(roomResponse.room);
        setMembers(roomResponse.members);
        setMessages(messagesResponse.results);
        setNextCursor(messagesResponse.nextCursor);

        socket.connect(
          handleSocketEvent,
          (status) => {
            if (isActive) {
              setConnectionStatus(status);
            }
          },
        );
      } catch (err) {
        if (isActive) {
          setError(getErrorMessage(err));
          setConnectionStatus("error");
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    }

    initialize();

    return () => {
      isActive = false;
      socket.disconnect();
      socketRef.current = null;
    };
  }, [handleSocketEvent]);

  const loadOlderMessages = useCallback(async () => {
    if (!nextCursor || isLoadingOlder) return;

    setIsLoadingOlder(true);
    setError(null);

    try {
      const response = await chatApi.getMessages(
        nextCursor,
        PAGE_SIZE,
      );

      setMessages((current) =>
        mergeMessages(current, response.results),
      );

      setNextCursor(response.nextCursor);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setIsLoadingOlder(false);
    }
  }, [nextCursor, isLoadingOlder]);

  const sendMessage = useCallback(async (content: string) => {
    const normalizedContent = content.trim();

    if (!normalizedContent || isSending) return false;

    setIsSending(true);
    setError(null);

    try {
      const message = await chatApi.sendMessage({
        content: normalizedContent,
      });

      setMessages((current) =>
        mergeMessages(current, [message]),
      );

      return true;
    } catch (err) {
      setError(getErrorMessage(err));
      return false;
    } finally {
      setIsSending(false);
    }
  }, [isSending]);

  return {
    room,
    members,
    messages,

    isLoading,
    isLoadingOlder,
    isSending,

    hasOlderMessages: Boolean(nextCursor),

    connectionStatus,
    error,

    loadOlderMessages,
    sendMessage,
  };
}
