
"use client";

import { useEffect, useRef } from "react";
import { ChevronUp, LoaderCircle } from "lucide-react";

import type { ChatMessage } from "../types/chat.types";
import ChatMessageItem from "./chatMessageItem";
import ChatEmptyState from "./chatEmptyState";

type ChatMessagesProps = {
  messages: ChatMessage[];
  isLoadingOlder: boolean;
  hasOlderMessages: boolean;
  onLoadOlder: () => void;
};

export default function ChatMessages({
  messages,
  isLoadingOlder,
  hasOlderMessages,
  onLoadOlder,
}: ChatMessagesProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

const lastMessageId = messages.at(-1)?.id;

useEffect(() => {
  bottomRef.current?.scrollIntoView({
    behavior: "smooth",
    block: "end",
  });
}, [lastMessageId]);

  if (messages.length === 0) {
    return <ChatEmptyState />;
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-3 py-5 sm:px-6">
      {hasOlderMessages && (
        <button
          type="button"
          onClick={onLoadOlder}
          disabled={isLoadingOlder}
          className="mx-auto mb-6 flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-xs text-muted-foreground transition hover:text-primary disabled:opacity-50"
        >
          {isLoadingOlder ? (
            <LoaderCircle size={15} className="animate-spin" />
          ) : (
            <ChevronUp size={15} />
          )}

          {isLoadingOlder
            ? "در حال دریافت پیام‌ها..."
            : "مشاهده پیام‌های قدیمی‌تر"}
        </button>
      )}

      <div className="mt-auto flex flex-col gap-5">
        {messages.map((message) => (
          <ChatMessageItem
            key={message.id}
            message={message}
          />
        ))}
      </div>

      <div ref={bottomRef} />
    </div>
  );
}
