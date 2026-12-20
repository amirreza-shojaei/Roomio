
import type { Reservation } from "../types/reservation.types";

export const initialReservations: Reservation[] = [
  {
    id: 1,
    trackingCode: "RM-1405-001",

    student: {
      id: 101,
      firstName: "علی",
      lastName: "احمدی",
      studentNumber: "40123456",
      phone: "09123456789",
      email: "ali@example.com",
      major: "مهندسی کامپیوتر",
      degree: "کارشناسی",
      entryYear: 1401,
      avatar: null,

      lifestyle: {
        sleepSchedule: "شب‌زنده‌دار",
        cleanliness: "زیاد",
        noiseTolerance: "متوسط",
        studyHabit: "مطالعه در سکوت",
        socialPersonality: "متعادل",
        smoking: "خیر",
        sensitivities: ["حساسیت به گردوغبار"],
      },
    },

    room: {
      id: 201,
      building: "ساختمان شماره یک",
      roomNumber: "۲۰۴",
      floor: 2,
      capacity: 4,
      occupied: 2,
      availableBeds: 2,
      configuration: "دو تخت دوطبقه",
    },

    compatibility: {
      score: 92,
      level: "excellent",
      summary: "تطابق بالایی میان ترجیحات دانشجو و شرایط اتاق وجود دارد.",

      factors: [
        {
          title: "برنامه خواب",
          studentPreference: "شب‌زنده‌دار",
          roomCondition: "ساکنان با برنامه خواب مشابه",
          score: 95,
        },
        {
          title: "نظافت",
          studentPreference: "اهمیت زیاد",
          roomCondition: "استاندارد نظافت بالا",
          score: 90,
        },
        {
          title: "تحمل سر و صدا",
          studentPreference: "متوسط",
          roomCondition: "محیط نسبتاً آرام",
          score: 88,
        },
        {
          title: "عادت مطالعه",
          studentPreference: "مطالعه در سکوت",
          roomCondition: "محیط مناسب مطالعه",
          score: 95,
        },
      ],
    },

    status: "pending",
    requestedAt: "2026-12-18T10:30:00",
    reviewedAt: null,
    rejectionReason: null,
  },

  {
    id: 2,
    trackingCode: "RM-1405-002",

    student: {
      id: 102,
      firstName: "محمد",
      lastName: "رضایی",
      studentNumber: "40234567",
      phone: "09129876543",
      email: "mohammad@example.com",
      major: "مهندسی برق",
      degree: "کارشناسی",
      entryYear: 1402,
      avatar: null,

      lifestyle: {
        sleepSchedule: "منظم",
        cleanliness: "متوسط",
        noiseTolerance: "کم",
        studyHabit: "مطالعه گروهی",
        socialPersonality: "اجتماعی",
        smoking: "خیر",
        sensitivities: [],
      },
    },

    room: {
      id: 202,
      building: "ساختمان شماره دو",
      roomNumber: "۱۰۸",
      floor: 1,
      capacity: 2,
      occupied: 1,
      availableBeds: 1,
      configuration: "دو تخت یک‌نفره",
    },

    compatibility: {
      score: 76,
      level: "good",
      summary: "بیشتر ویژگی‌های دانشجو با شرایط اتاق هماهنگ هستند.",

      factors: [
        {
          title: "برنامه خواب",
          studentPreference: "منظم",
          roomCondition: "برنامه خواب منظم",
          score: 90,
        },
        {
          title: "نظافت",
          studentPreference: "متوسط",
          roomCondition: "استاندارد نظافت بالا",
          score: 75,
        },
        {
          title: "تحمل سر و صدا",
          studentPreference: "کم",
          roomCondition: "محیط آرام",
          score: 95,
        },
        {
          title: "عادت مطالعه",
          studentPreference: "مطالعه گروهی",
          roomCondition: "مطالعه فردی",
          score: 44,
        },
      ],
    },

    status: "pending",
    requestedAt: "2026-12-19T09:15:00",
    reviewedAt: null,
    rejectionReason: null,
  },

  {
    id: 3,
    trackingCode: "RM-1405-003",

    student: {
      id: 103,
      firstName: "امیر",
      lastName: "حسینی",
      studentNumber: "40098765",
      phone: "09121112233",
      email: "amir@example.com",
      major: "مهندسی عمران",
      degree: "کارشناسی",
      entryYear: 1400,
      avatar: null,

      lifestyle: {
        sleepSchedule: "منظم",
        cleanliness: "زیاد",
        noiseTolerance: "کم",
        studyHabit: "مطالعه در سکوت",
        socialPersonality: "درون‌گرا",
        smoking: "خیر",
        sensitivities: [],
      },
    },

    room: {
      id: 203,
      building: "ساختمان شماره یک",
      roomNumber: "۳۰۲",
      floor: 3,
      capacity: 2,
      occupied: 2,
      availableBeds: 0,
      configuration: "دو تخت یک‌نفره",
    },

    compatibility: {
      score: 58,
      level: "moderate",
      summary: "برخی ویژگی‌ها با شرایط اتاق هماهنگی کمتری دارند.",

      factors: [
        {
          title: "برنامه خواب",
          studentPreference: "منظم",
          roomCondition: "متغیر",
          score: 65,
        },
        {
          title: "نظافت",
          studentPreference: "زیاد",
          roomCondition: "متوسط",
          score: 60,
        },
        {
          title: "تحمل سر و صدا",
          studentPreference: "کم",
          roomCondition: "محیط آرام",
          score: 90,
        },
        {
          title: "عادت مطالعه",
          studentPreference: "مطالعه در سکوت",
          roomCondition: "مطالعه گروهی",
          score: 30,
        },
      ],
    },

    status: "pending",
    requestedAt: "2026-12-19T11:00:00",
    reviewedAt: null,
    rejectionReason: null,
  },

  {
    id: 4,
    trackingCode: "RM-1405-004",

    student: {
      id: 104,
      firstName: "رضا",
      lastName: "محمدی",
      studentNumber: "39987654",
      phone: "09123334455",
      email: "reza@example.com",
      major: "مهندسی مکانیک",
      degree: "کارشناسی",
      entryYear: 1399,
      avatar: null,

      lifestyle: {
        sleepSchedule: "منظم",
        cleanliness: "زیاد",
        noiseTolerance: "متوسط",
        studyHabit: "مطالعه فردی",
        socialPersonality: "متعادل",
        smoking: "خیر",
        sensitivities: [],
      },
    },

    room: {
      id: 204,
      building: "ساختمان شماره دو",
      roomNumber: "۲۰۵",
      floor: 2,
      capacity: 4,
      occupied: 3,
      availableBeds: 1,
      configuration: "دو تخت دوطبقه",
    },

    compatibility: {
      score: 84,
      level: "good",
      summary: "تطابق مناسبی میان ویژگی‌های فرد و اتاق مشاهده می‌شود.",

      factors: [
        {
          title: "برنامه خواب",
          studentPreference: "منظم",
          roomCondition: "منظم",
          score: 90,
        },
        {
          title: "نظافت",
          studentPreference: "زیاد",
          roomCondition: "زیاد",
          score: 90,
        },
        {
          title: "تحمل سر و صدا",
          studentPreference: "متوسط",
          roomCondition: "متوسط",
          score: 75,
        },
        {
          title: "عادت مطالعه",
          studentPreference: "مطالعه فردی",
          roomCondition: "مطالعه فردی",
          score: 80,
        },
      ],
    },

    status: "approved",
    requestedAt: "2026-12-15T12:00:00",
    reviewedAt: "2026-12-16T09:00:00",
    rejectionReason: null,
  },
];
