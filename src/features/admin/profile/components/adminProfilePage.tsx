
"use client";

import { useAdminProfile } from "../hooks/useAdminProfile";

import AdminProfileHeader from "./adminProfileHeader";
import AdminPersonalInfo from "./adminPersonalInfo";
import AdminOrganizationCard from "./adminOrganizationCard";
import AdminSecurityCard from "./adminSecurityCard";
import EditAdminProfileDialog from "./editAdminProfileDialog";

export default function AdminProfilePage() {
  const {
    profile,
    isEditing,
    setIsEditing,
    updateProfile,
    updateAvatar,
  } = useAdminProfile();

  return (
    <div className="mx-auto w-full max-w-[1400px] space-y-6 pb-8">
      <div>
        <h1 className="text-2xl font-extrabold text-foreground">
          پروفایل مدیر
        </h1>

        <p className="mt-2 text-sm text-muted-foreground">
          اطلاعات حساب کاربری و تنظیمات امنیتی خود را مدیریت کنید.
        </p>
      </div>

      <AdminProfileHeader
        profile={profile}
        onAvatarChange={updateAvatar}
      />

      <div className="grid items-start gap-5 xl:grid-cols-3">
        <div className="space-y-5 xl:col-span-2">
          <AdminPersonalInfo
            profile={profile}
            onEdit={() => setIsEditing(true)}
          />

          <AdminSecurityCard />
        </div>

        <div>
          <AdminOrganizationCard profile={profile} />
        </div>
      </div>

      {isEditing && (
        <EditAdminProfileDialog
          profile={profile}
          onClose={() => setIsEditing(false)}
          onSave={updateProfile}
        />
      )}
    </div>
  );
}
