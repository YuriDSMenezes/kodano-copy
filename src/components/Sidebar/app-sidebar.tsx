"use client"

import * as React from "react"
import { CompanySidebarMenu } from "@/components/organization/company-sidebar-menu"
import { NavUser } from "@/components/Sidebar/nav-user"
import { SidebarComponent } from "@/components/ui/sidebar"
import { MenuItems } from "@/components/sidebar/menu-items"
import { useUser } from "@clerk/nextjs"

export function AppSidebar({ ...props }: React.ComponentProps<typeof SidebarComponent>) {
  const { user } = useUser();

  const userData = user
    ? {
        name: user.fullName || user.firstName || user.emailAddresses[0]?.emailAddress || "Usuário",
        email: user.emailAddresses[0]?.emailAddress || "",
        avatar: user.imageUrl || "",
      }
    : {
        name: "Usuário",
        email: "",
        avatar: "",
      };

  return (
    <SidebarComponent collapsible="icon" {...props}>
      <SidebarComponent.Header>
        <CompanySidebarMenu />
      </SidebarComponent.Header>
      <SidebarComponent.Content>
        <MenuItems />
      </SidebarComponent.Content>
      <SidebarComponent.Footer>
        <NavUser user={userData} />
      </SidebarComponent.Footer>
      <SidebarComponent.Rail />
    </SidebarComponent>
  )
}