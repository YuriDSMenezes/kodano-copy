"use client"

import * as React from "react"
import {
  GalleryVerticalEnd,
  Home,
  SquareTerminal,
  UserPlus,
} from "lucide-react"

import { TeamSwitcher } from "@/components/Sidebar/team-switcher"
import { NavUser } from "@/components/Sidebar/nav-user"
import { SidebarComponent } from "@/components/ui/sidebar"
import { NavTree, type NavGroup } from "./nav-tree"

const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  teams: [
    {
      name: "Acme Inc",
      logo: GalleryVerticalEnd,
      plan: "Enterprise",
    },
  ],
  navMain: [
    {
      title: "Dashboard",
      url: "/dashboard",
      icon: Home,
      isActive: true,
    },
    {
      title: "Users",
      url: "#",
      icon: SquareTerminal,
      isActive: true,
      items: [
        { title: "Lista", url: "/Users" },
      ],
    },
  ],
  projects: []
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof SidebarComponent>) {
  const groups: NavGroup[] = [
    {
      label: "Home",
      items: data.navMain.map((i) => ({
        title: i.title,
        url: i.url,
        icon: i.icon,
        isActive: i.isActive,
        items: i.items?.map((s) => ({ title: s.title, url: s.url })),
      })),
    },
  ]

  return (
    <SidebarComponent collapsible="icon" {...props}>
      <SidebarComponent.Header>
        <TeamSwitcher teams={data.teams} />
      </SidebarComponent.Header>
      <SidebarComponent.Content>
        <NavTree groups={groups} />
      </SidebarComponent.Content>
      <SidebarComponent.Footer>
        <NavUser user={data.user} />
      </SidebarComponent.Footer>
      <SidebarComponent.Rail />
    </SidebarComponent>
  )
}