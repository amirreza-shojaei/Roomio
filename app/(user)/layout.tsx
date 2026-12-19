import DashboardShell from "@/src/components/layouts/dashboardShell";
import { RequestsProvider } from "@/src/features/user/requests/context/requestsContext";
import { AuthGuard } from "@/src/features/auth/components/AuthGuard";

export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard role="student">
      <RequestsProvider>
        <DashboardShell variant="student">{children}</DashboardShell>
      </RequestsProvider>
    </AuthGuard>
  );
}
