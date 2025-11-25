import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <Header />
      <div className="flex">
      <Sidebar />
      <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}
