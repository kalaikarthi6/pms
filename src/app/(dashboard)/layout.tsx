import type { Metadata } from "next";
import "./dashboard.css";
import { Topbar } from "@/components/layout/Topbar";
import { Sidebar } from "@/components/layout/Sidebar";
import { GlobalSearch } from "@/components/layout/GlobalSearch";
import { ConfirmModal } from "@/components/ui/ConfirmModal";
import { Toast } from "@/components/ui/Toast";

export const metadata: Metadata = {
  title: "Dashboard — AUM Sol Corp PMS",
  description: "Secure dashboard for AUM Sol Corp Property Management System",
  robots: { index: false, follow: false },
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="dashboard-shell">
      <Topbar />
      <div className="dashboard-content">
        <Sidebar />
        <main className="main">{children}</main>
      </div>
      <GlobalSearch />
      <ConfirmModal />
      <Toast />
    </div>
  );
}
