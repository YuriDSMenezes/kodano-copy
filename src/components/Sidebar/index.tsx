'use client'
import * as React from "react"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import Link from "next/link"
import { useParams } from "next/navigation"
import { ChevronDown } from "lucide-react"

interface AppSidebarProps {
  data: {
    title: string
    url: string
    items: {
      title: string
      url: string
    }[]
  }[]
}

export function AppSidebar({ data, ...props }: AppSidebarProps) {
  const params = useParams()
  const companyId = params?.companyId as string
  
  return (
    <Sidebar {...props}>
      <SidebarHeader>
        <Link href="/" className="text-2xl font-bold pl-2">
          Kodano
        </Link>
      </SidebarHeader>
      <SidebarContent>
        {data?.map((item) => (
          <Collapsible key={item.title} defaultOpen className="group/collapsible">
            <SidebarGroup>
              <SidebarGroupLabel asChild>
                <CollapsibleTrigger className="flex items-center justify-between w-full cursor-pointer">
                  <span>{item.title}</span>
                  <ChevronDown className="ml-auto h-4 w-4 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-180" />
                </CollapsibleTrigger>
              </SidebarGroupLabel>
              <CollapsibleContent>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {item.items.map((subItem) => (
                      <SidebarMenuItem key={subItem.title}>
                        <SidebarMenuButton asChild className="cursor-pointer">
                          <Link href={subItem.url.replace('[companyId]', companyId || '')}>
                            {subItem.title}
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </CollapsibleContent>
            </SidebarGroup>
          </Collapsible>
        ))}
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  )
}
