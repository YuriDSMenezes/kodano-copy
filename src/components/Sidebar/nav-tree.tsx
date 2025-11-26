"use client"

import * as React from "react"
import Link from "next/link"
import { ChevronRight, type LucideIcon } from "lucide-react"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { SidebarComponent } from "@/components/ui/sidebar"

export type NavNode = {
  title: string
  url?: string
  icon?: LucideIcon | React.ElementType
  isActive?: boolean
  items?: NavNode[]
}

export type NavGroup = {
  label?: string
  items: NavNode[]
}

export function NavTree({ groups }: { groups: NavGroup[] }) {
  return (
    <>
      {groups.map((group, gi) => (
        <SidebarComponent.Group key={group.label ?? gi}>
          {group.label ? <SidebarComponent.Label>{group.label}</SidebarComponent.Label> : null}
          <SidebarComponent.MenuItem>
            {group.items.map((item) => (
              <TreeItem key={item.title} node={item} />
            ))}
          </SidebarComponent.MenuItem>
        </SidebarComponent.Group>
      ))}
    </>
  )
}

function TreeItem({ node }: { node: NavNode }) {
  const hasChildren = !!node.items?.length
  const Icon = node.icon as LucideIcon | React.ElementType

  if (hasChildren) {
    return (
      <Collapsible asChild defaultOpen={node.isActive} className="group/collapsible">
        <SidebarComponent.MenuItem>
          <CollapsibleTrigger asChild>
            <SidebarComponent.MenuButton tooltip={node.title} isActive={node.isActive}>
              {Icon ? <Icon /> : null}
              <span>{node.title}</span>
              <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
            </SidebarComponent.MenuButton>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <SidebarComponent.MenuSub>
              {node.items!.map((sub) => (
                <SidebarComponent.MenuSubItem key={sub.title}>
                  {sub.url ? (
                    <SidebarComponent.MenuSubButton asChild>
                      <Link href={sub.url}>
                        <span>{sub.title}</span>
                      </Link>
                    </SidebarComponent.MenuSubButton>
                  ) : (
                    <SidebarComponent.MenuSubButton>
                      <span>{sub.title}</span>
                    </SidebarComponent.MenuSubButton>
                  )}
                </SidebarComponent.MenuSubItem>
              ))}
            </SidebarComponent.MenuSub>
          </CollapsibleContent>
        </SidebarComponent.MenuItem>
      </Collapsible>
    )
  }

  return (
    <SidebarComponent.MenuItem>
      {node.url ? (
        <SidebarComponent.MenuButton asChild tooltip={node.title} isActive={node.isActive}>
          <Link href={node.url}>
            {Icon ? <Icon /> : null}
            <span>{node.title}</span>
          </Link>
        </SidebarComponent.MenuButton>
      ) : (
        <SidebarComponent.MenuButton tooltip={node.title} isActive={node.isActive}>
          {Icon ? <Icon /> : null}
          <span>{node.title}</span>
        </SidebarComponent.MenuButton>
      )}
    </SidebarComponent.MenuItem>
  )
}