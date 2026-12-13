import { Suspense } from "react";
import RoomSearchPage from "@/src/features/rooms/components/roomSearchPage";

export default function RoomsPage() {
  return (
    <Suspense
      fallback={
        <div className="p-6 text-center text-muted-foreground">
          در حال بارگذاری اتاق‌ها...
        </div>
      }
    >
      <RoomSearchPage />
    </Suspense>
  );
}