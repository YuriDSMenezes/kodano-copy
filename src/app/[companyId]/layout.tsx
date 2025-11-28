import { QueryProvider } from "@/providers/query-provider";
import { AuthProvider } from "@/providers/clerk-provider";
import { OrganizationProvider } from "@/providers/organization-provider";

import "../globals.css";
import { SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/Sidebar";
import { Header } from "@/components/layout/Header";
import { Main } from '@/components/layout/main'


export default function CompanyIdLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <OrganizationProvider>
        <SidebarProvider>
          <AppSidebar />
          <SidebarInset>
            <Header component={<SidebarTrigger />} />
            <QueryProvider>
              <Main>
                {children}
              </Main>
            </QueryProvider>
          </SidebarInset>
        </SidebarProvider>
      </OrganizationProvider>
    </AuthProvider>
  );
}