"use client";

import { useCallback, useRef, useState } from "react";

import { notificationApi } from "../api/headerApi";

import type {
  StudentNotification,
} from "../types/notification.types";

interface UseNotificationsReturn {
  notifications: StudentNotification[];

  unreadCount: number;

  loading: boolean;
  markingAll: boolean;
  markingId: number | null;

  error: string | null;

  fetchNotifications: () => Promise<void>;
  fetchUnreadCount: () => Promise<void>;

  markAsRead: (
    notification: StudentNotification
  ) => Promise<void>;

  markAllAsRead: () => Promise<void>;
}

function getErrorMessage(error: unknown): string {
  const err = error as {
    response?: {
      data?: {
        message?: string;
        detail?: string;
      };
    };
  };

  return (
    err.response?.data?.message ||
    err.response?.data?.detail ||
    "ارتباط با سرور با مشکل مواجه شد."
  );
}

export function useNotifications(): UseNotificationsReturn {
  const [notifications, setNotifications] = useState<
    StudentNotification[]
  >([]);

  const [unreadCount, setUnreadCount] = useState(0);

  const [loading, setLoading] = useState(false);
  const [markingAll, setMarkingAll] = useState(false);

  const [markingId, setMarkingId] = useState<number | null>(
    null
  );

  const [error, setError] = useState<string | null>(null);

  // جلوگیری از درخواست هم‌زمان برای دریافت تعداد اعلان‌ها
  const unreadRequestRef = useRef(false);

  const markingIdRef = useRef<number | null>(null);
  const markingAllRef = useRef(false);

  // دریافت تعداد اعلان‌های خوانده‌نشده
  const fetchUnreadCount = useCallback(async () => {
    if (unreadRequestRef.current) return;

    unreadRequestRef.current = true;

    try {
      const data = await notificationApi.getUnreadCount();

      if (data.success) {
        setUnreadCount(data.unreadCount);
      }
    } catch (error) {
      console.error(
        "Fetch unread notifications failed:",
        error
      );
    } finally {
      unreadRequestRef.current = false;
    }
  }, []);

  // دریافت فهرست اعلان‌ها
  const fetchNotifications = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await notificationApi.getNotifications({
        page: 1,
        pageSize: 20,
        unreadOnly: false,
      });

      if (!data.success) {
        throw new Error(
          data.message || "دریافت اعلان‌ها ناموفق بود."
        );
      }

      setNotifications(data.notifications ?? []);
      setUnreadCount(data.unreadCount ?? 0);
    } catch (error) {
      setError(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }, []);

  // خواندن یک اعلان
  const markAsRead = useCallback(
    async (notification: StudentNotification) => {
      if (
        notification.kind !== "notification" ||
        notification.isRead ||
        markingIdRef.current !== null ||
        markingAllRef.current
      ) {
        return;
      }

      markingIdRef.current = notification.id;
      setMarkingId(notification.id);

      try {
        const data = await notificationApi.markAsRead(
          notification.id
        );

        if (!data.success) {
          throw new Error(
            data.message || "خواندن اعلان ناموفق بود."
          );
        }

        setNotifications((prev) =>
          prev.map((item) =>
            item.id === notification.id
              ? {
                  ...item,
                  isRead: true,
                  readAt:
                    data.readAt ?? new Date().toISOString(),
                }
              : item
          )
        );

        setUnreadCount((prev) => Math.max(0, prev - 1));
      } catch (error) {
        setError(getErrorMessage(error));
      } finally {
        markingIdRef.current = null;
        setMarkingId(null);
      }
    },
    []
  );

  // خواندن تمام اعلان‌ها
  const markAllAsRead = useCallback(async () => {
    if (
      markingAllRef.current ||
      markingIdRef.current !== null ||
      unreadCount === 0
    ) {
      return;
    }

    markingAllRef.current = true;
    setMarkingAll(true);
    setError(null);

    try {
      const data = await notificationApi.markAllAsRead();

      if (!data.success) {
        throw new Error(
          data.message || "خواندن اعلان‌ها ناموفق بود."
        );
      }

      setNotifications((prev) =>
        prev.map((item) =>
          item.kind === "notification"
            ? {
                ...item,
                isRead: true,
                readAt:
                  item.readAt ?? new Date().toISOString(),
              }
            : item
        )
      );

      setUnreadCount(0);
    } catch (error) {
      setError(getErrorMessage(error));
    } finally {
      markingAllRef.current = false;
      setMarkingAll(false);
    }
  }, [unreadCount]);

  return {
    notifications,
    unreadCount,

    loading,
    markingAll,
    markingId,

    error,

    fetchNotifications,
    fetchUnreadCount,

    markAsRead,
    markAllAsRead,
  };
}