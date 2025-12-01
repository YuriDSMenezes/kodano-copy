"use client"

import { useOrganization } from "@clerk/nextjs"
import { AppSidebar } from "@/components/Sidebar"
import { Header } from "@/components/layout/Header"
import { Loader2 } from "lucide-react"
import { CompanyListPage } from "../companies/components/company-list-page"
import { usePathname } from "next/navigation"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"


const data = [
    {
        title: "Empresas e Usuários",
        url: "/companies",
        items: [    
            {
                title: "Empresas",
                url: "/companies",
            },
            {
                title: "Usuários",
                url: "/users",
            },
        ],
    },
]

export function DashboardLayoutClient({
  children,
}: {
  children: React.ReactNode
}) {
  const { organization, isLoaded } = useOrganization()
  const pathname = usePathname()

  if (pathname === "/empresas") {
    return (
      <div>
        <Header />
        <div className="flex">
          <main className="flex-1">{children}</main>
        </div>
      </div>
    )
  }

  if (!isLoaded) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center space-y-4">
          <Loader2 className="h-8 w-8 animate-spin mx-auto text-[#00C8DC]" />
          <p className="text-muted-foreground">Carregando...</p>
        </div>
      </div>
    )
  }

    return (
        <div>
            <Header />
            <div className="flex">
            <SidebarProvider>
                <AppSidebar data={data} />
                <SidebarInset>
                    <CompanyListPage />
                </SidebarInset>
            </SidebarProvider>
      </div>
    </div>
  )
}
