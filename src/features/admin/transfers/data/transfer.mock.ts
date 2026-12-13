
import type { TransferRequest } from "../types/transfer.types";

export const mockTransfers: TransferRequest[] = [
  {
    id: 1,
    student: {
      id: 101,
      name: "علی احمدی",
      studentNumber: "40112345",
      phone: "09123456789",
    },
    currentRoom: {
      building: "ساختمان شماره یک",
      roomNumber: "204",
      floor: 2,
    },
    targetRoom: {
      building: "ساختمان شماره یک",
      roomNumber: "301",
      floor: 3,
    },
    reason: "عدم سازگاری با هم‌اتاقی",
    description:
      "برنامه خواب و مطالعه من با شرایط فعلی اتاق هماهنگی ندارد.",
    status: "pending",
    createdAt: Date.now() - 86400000,
  },
  {
    id: 2,
    student: {
      id: 102,
      name: "محمد رضایی",
      studentNumber: "40212345",
      phone: "09123456780",
    },
    currentRoom: {
      building: "ساختمان شماره دو",
      roomNumber: "105",
      floor: 1,
    },
    targetRoom: {
      building: "ساختمان شماره دو",
      roomNumber: "210",
      floor: 2,
    },
    reason: "نزدیکی به کلاس‌ها",
    description:
      "به دلیل شرایط برنامه درسی درخواست تغییر اتاق دارم.",
    status: "approved",
    adminNote: "درخواست بررسی و تأیید شد.",
    createdAt: Date.now() - 172800000,
    reviewedAt: Date.now() - 86400000,
  },
  {
    id: 3,
    student: {
      id: 103,
      name: "رضا کریمی",
      studentNumber: "40312345",
      phone: "09123456781",
    },
    currentRoom: {
      building: "ساختمان شماره یک",
      roomNumber: "110",
      floor: 1,
    },
    targetRoom: {
      building: "ساختمان شماره سه",
      roomNumber: "205",
      floor: 2,
    },
    reason: "شرایط نامناسب اتاق",
    description:
      "امکانات اتاق فعلی با نیازهای من سازگار نیست.",
    status: "rejected",
    adminNote: "ظرفیت اتاق مقصد تکمیل است.",
    createdAt: Date.now() - 259200000,
    reviewedAt: Date.now() - 172800000,
  },
];
