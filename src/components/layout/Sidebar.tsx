"use client";

import { AppSidebar } from "@/components/Sidebar/app-sidebar"
import { SidebarComponent } from "@/components/ui/sidebar"

export function Sidebar() {
  return (
    <SidebarComponent.Provider>
      <AppSidebar />
    </SidebarComponent.Provider>
  )
}