"use client";

import { ArrowLeft, BedDouble, Check, DoorOpen} from "lucide-react";
import Link from "next/link";

export default function ResidenceOverview() {

  return (
    <section className="rounded-2xl border border-border bg-card p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div><h2 className="text-lg font-extrabold">اقامت فعلی</h2><p className="mt-1 text-xs text-muted-foreground">خلاصه اتاق و تخت اختصاص‌یافته</p></div>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-bold text-primary"><Check size={14}/>فعال</span>
      </div>
      <div className="mt-4 flex items-center gap-3 rounded-xl border border-border bg-card-secondary p-3">
        <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary"><DoorOpen size={23}/></span>
        <div><h3 className="text-xl font-extrabold">اتاق 110</h3><p className="mt-1 text-xs text-muted-foreground">ساختمان A · طبقه 2 · بال</p></div>
      </div>
      <dl className="mt-4 grid grid-cols-2 divide-x divide-x-reverse divide-border rounded-xl border border-border">
        <div className="p-3"><dt className="text-xs text-muted-foreground">تخت شما</dt><dd className="mt-1 flex items-center gap-1 text-sm font-bold"><BedDouble size={16}/> تخت 5</dd></div>
        <div className="p-3"><dt className="text-xs text-muted-foreground">موقعیت تخت</dt><dd className="mt-1 text-sm font-bold">مرکز</dd></div>
      </dl>
      <Link href="#" className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-sm font-bold text-primary hover:bg-primary/10">مشاهده پلان و جزئیات اتاق <ArrowLeft size={16}/></Link>
    </section>
  );
}
