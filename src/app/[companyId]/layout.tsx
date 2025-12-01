import { QueryProvider } from "@/providers/query-provider";
import { AuthProvider } from "@/providers/clerk-provider";
import { OrganizationProvider } from "@/providers/organization-provider";

import "../globals.css";
import { SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/Sidebar";
import { Header } from "@/components/layout/Header";
import { Main } from '@/components/layout/main'

const data =[
  {
    title: "Dashboard",
    url: "/[companyId]/dashboard",
    items: [
      {
        title: "Dashboard",
        url: "/[companyId]/dashboard",
      },
    ]
  },
  {
    title: "Financeiro",
    url: "/[companyId]/financial",
    items: [
          {
            title: "Movimentações",
            url: "/[companyId]/financial/movimentations",
          },
          {
            title: "Extrato",
            url: "/[companyId]/financial/extract",
          },
          {
            title: "Liquidações",
            url: "/[companyId]/financial/settlements",
          },
          {
            title: "Saques",
            url: "/[companyId]/financial/withdrawals",
          },
          {
            title: "Calendário",
            url: "/[companyId]/financial/calendar",
          },
          {
            title: "Transações",
            url: "/[companyId]/financial/transactions",
          }
    ],
  }
]

export default function CompanyIdLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <OrganizationProvider>
        <SidebarProvider>
          <AppSidebar data={data} />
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