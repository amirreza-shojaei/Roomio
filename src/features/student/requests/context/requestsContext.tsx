"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
} from "react";

import { mockRequests } from "../data/mock-requests";

import type {
  RequestDirection,
  RequestStatus,
  TargetBedStatus,
  TransferRequest,
  RequestLocation,
} from "../types/request.types";

export type RequestTab = "all" | RequestDirection;

type NewRequestInput = {
  targetBedStatus: TargetBedStatus;
  currentLocation: RequestLocation;
  targetLocation: RequestLocation;
  description: string;
};

type RequestsContextType = {
  requests: TransferRequest[];
  activeTab: RequestTab;
  setActiveTab: (tab: RequestTab) => void;
  filteredRequests: TransferRequest[];
  selectedRequest: TransferRequest | null;
  setSelectedRequest: (request: TransferRequest | null) => void;
  addRequest: (input: NewRequestInput) => TransferRequest;
  cancelRequest: (id: number) => void;
  respondToRequest: (id: number, accepted: boolean) => void;
};

const RequestsContext = createContext<RequestsContextType | null>(null);

export function RequestsProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [requests, setRequests] = useState<TransferRequest[]>(mockRequests);
  const [activeTab, setActiveTab] = useState<RequestTab>("all");
  const [selectedRequest, setSelectedRequest] =
    useState<TransferRequest | null>(null);

  const filteredRequests = useMemo(
    () =>
      activeTab === "all"
        ? requests
        : requests.filter((request) => request.direction === activeTab),
    [activeTab, requests],
  );

  const addRequest = (input: NewRequestInput) => {
    const newRequest: TransferRequest = {
      id: Date.now(),
      direction: "sent",
      status:
        input.targetBedStatus === "available"
          ? "pending_admin"
          : "waiting_student",
      targetBedStatus: input.targetBedStatus,
      student: {
        id: 101,
        name: "علی احمدی",
        studentNumber: "402123456",
      },
      currentLocation: input.currentLocation,
      targetLocation: input.targetLocation,
      description: input.description,
      createdAt: new Date().toLocaleDateString("fa-IR"),
    };

    setRequests((current) => [newRequest, ...current]);

    return newRequest;
  };

  const updateStatus = (id: number, status: RequestStatus) => {
    setRequests((current) =>
      current.map((request) =>
        request.id === id
          ? {
              ...request,
              status,
              updatedAt: new Date().toLocaleDateString("fa-IR"),
            }
          : request,
      ),
    );

    setSelectedRequest((current) =>
      current?.id === id ? { ...current, status } : current,
    );
  };

  const cancelRequest = (id: number) => {
    updateStatus(id, "cancelled");
  };

  const respondToRequest = (id: number, accepted: boolean) => {
    updateStatus(id, accepted ? "pending_admin" : "rejected");
  };

  const value: RequestsContextType = {
    requests,
    activeTab,
    setActiveTab,
    filteredRequests,
    selectedRequest,
    setSelectedRequest,
    addRequest,
    cancelRequest,
    respondToRequest,
  };

  return (
    <RequestsContext.Provider value={value}>
      {children}
    </RequestsContext.Provider>
  );
}

export function useRequestsContext() {
  const context = useContext(RequestsContext);

  if (!context) {
    throw new Error(
      "useRequestsContext must be used inside RequestsProvider",
    );
  }

  return context;
}