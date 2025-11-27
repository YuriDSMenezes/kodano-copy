"use client";

import { useOrganization } from "@clerk/nextjs";
import { AppSidebar } from "@/components/Sidebar";
import { Sidebar } from "@/components/ui/sidebar";
import { Header } from "@/components/layout/Header";
import { Loader2 } from "lucide-react";
import { CompanyListPage } from "@/components/organization/company-list-page";
import { usePathname } from "next/navigation";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { organization, isLoaded } = useOrganization();
  const pathname = usePathname();

  if (pathname === "/empresas") {
    return (
      <div>
        <Header />
        <div className="flex">
          {/* <AppSidebar /> */}
          <main className="flex-1">{children}</main>
        </div>
      </div>
    );
  }

  if (!isLoaded) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center space-y-4">
          <Loader2 className="h-8 w-8 animate-spin mx-auto text-[#00C8DC]" />
          <p className="text-muted-foreground">Carregando...</p>
        </div>
      </div>
    );
  }

  if (!organization) {
    return (
      <div>
        <Header />
        <div className="flex">
          <AppSidebar />
          <main className="flex-1">
            <CompanyListPage />
          </main>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Header />
      <div className="flex">
        {/* <AppSidebar /> */}
        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}
