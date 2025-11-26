"use client";

import * as React from "react";
import { Building2, ChevronsUpDown, Check, Loader2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SidebarComponent, useSidebar } from "@/components/ui/sidebar";
import { useClerkOrganizations } from "@/hooks/use-clerk-organizations";
import { getRoleLabel } from "@/hooks/use-organizations";

export function CompanySidebarMenu() {
  const { isMobile } = useSidebar();
  const { companies, currentCompany, isLoading, isSwitching, switchCompany } = useClerkOrganizations();

  if (isLoading) {
    return (
      <SidebarComponent.Menu>
        <SidebarComponent.MenuItem>
          <SidebarComponent.MenuButton size="lg" disabled>
            <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
              <Loader2 className="size-4 animate-spin" />
            </div>
            <div className="grid flex-1 text-left text-sm leading-tight">
              <span className="truncate font-medium">Carregando...</span>
            </div>
          </SidebarComponent.MenuButton>
        </SidebarComponent.MenuItem>
      </SidebarComponent.Menu>
    );
  }

  if (!currentCompany && companies.length === 0) {
    return null;
  }

  const activeCompany = currentCompany || companies[0];

  return (
    <SidebarComponent.Menu>
      <SidebarComponent.MenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarComponent.MenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
              disabled={isSwitching}
            >
              <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                <Building2 className="size-4" />
              </div>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">{activeCompany.name}</span>
                <span className="truncate text-xs text-muted-foreground">
                  {getRoleLabel(activeCompany.role)}
                </span>
              </div>
              <ChevronsUpDown className="ml-auto" />
            </SidebarComponent.MenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-lg"
            align="start"
            side={isMobile ? "bottom" : "right"}
            sideOffset={4}
          >
            <DropdownMenuLabel className="text-muted-foreground text-xs">
              Empresas
            </DropdownMenuLabel>
            {companies.map((company) => {
              const isActive = company.id === currentCompany?.id;
              return (
                <DropdownMenuItem
                  key={company.id}
                  onClick={() => switchCompany(company.id)}
                  className="gap-2 p-2"
                  disabled={isSwitching || isActive}
                >
                  <div className="flex size-6 items-center justify-center rounded-md border">
                    <Building2 className="size-3.5 shrink-0" />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium">{company.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {getRoleLabel(company.role)}
                    </div>
                  </div>
                  {isActive && (
                    <Check className="ml-auto size-4 text-primary" />
                  )}
                  {isSwitching && isActive && (
                    <Loader2 className="ml-auto size-4 animate-spin" />
                  )}
                </DropdownMenuItem>
              );
            })}
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarComponent.MenuItem>
    </SidebarComponent.Menu>
  );
}


