
import {
  Building2,
  MapPin,
  Hash,
  ShieldCheck,
} from "lucide-react";

import type { AdminProfile } from "../types/adminProfile.types";

interface Props {
  profile: AdminProfile;
}

export default function AdminOrganizationCard({
  profile,
}: Props) {
  return (
    <section className="rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center gap-3">
        <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Building2 size={21} />
        </div>

        <div>
          <h2 className="font-bold text-foreground">
            سازمان محل فعالیت
          </h2>

          <p className="mt-1 text-xs text-muted-foreground">
            اطلاعات سازمان مرتبط با حساب مدیر
          </p>
        </div>
      </div>

      <div className="mt-5 space-y-4">
        <div>
          <p className="text-xs text-muted-foreground">
            نام سازمان
          </p>

          <p className="mt-1 text-sm font-semibold text-foreground">
            {profile.organization.name}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Hash size={16} className="text-muted-foreground" />

          <div>
            <p className="text-[11px] text-muted-foreground">
              کد سازمان
            </p>

            <p className="mt-1 text-sm font-medium text-foreground">
              {profile.organization.code}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-2">
          <MapPin size={16} className="mt-0.5 text-muted-foreground" />

          <div>
            <p className="text-[11px] text-muted-foreground">
              آدرس
            </p>

            <p className="mt-1 text-sm text-foreground">
              {profile.organization.address}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-5 flex items-center gap-2 rounded-xl bg-primary/5 p-3 text-xs text-primary">
        <ShieldCheck size={17} />
        ارتباط سازمانی حساب مدیر
      </div>
    </section>
  );
}
