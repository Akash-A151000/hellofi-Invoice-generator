// app/dashboard/layout.tsx
import { Sidebar } from "@/components/sidebar/Sidebar";
import { MainContent } from "@/components/layout/MainContent";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />
      <MainContent>{children}</MainContent>
    </div>
  );
}
