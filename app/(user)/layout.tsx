import DashboardShell from "@/src/components/layouts/dashboardShell";
import { RequestsProvider } from "@/src/features/requests/context/requestsContext";

export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RequestsProvider>
      <DashboardShell>
        {children}
      </DashboardShell>
    </RequestsProvider>
  );
}