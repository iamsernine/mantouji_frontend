import { CoopDashboardShell } from "@/components/dashboard/cooperative/CoopDashboardShell";
import { CoopDashboardProvider } from "@/contexts/coop-dashboard-context";

export default function CooperativeDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <CoopDashboardProvider>
      <CoopDashboardShell>{children}</CoopDashboardShell>
    </CoopDashboardProvider>
  );
}
