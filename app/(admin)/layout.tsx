import DashboardShell from "@/src/components/layouts/dashboardShell";
import { AuthGuard } from "@/src/features/auth/components/AuthGuard";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard role="admin">
      <DashboardShell variant="admin">{children}</DashboardShell>
    </AuthGuard>
  );
}
