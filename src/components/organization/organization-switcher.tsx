"use client";

import { Building2, ChevronDown, Check } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { useClerkOrganizations } from "@/hooks/use-clerk-organizations";
import { maskCNPJ, getRoleLabel } from "@/hooks/use-organizations";
import { Loader2 } from "lucide-react";

export function OrganizationSwitcher() {
  const { companies, currentCompany, isLoading, isSwitching, switchCompany } = useClerkOrganizations();

  if (isLoading || !currentCompany) {
    return (
      <Button variant="outline" disabled className="gap-2">
        <Loader2 className="h-4 w-4 animate-spin" />
        <span className="hidden sm:inline">Carregando...</span>
      </Button>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          className="gap-2 text-[var(--dashboard-text-secondary)] hover:bg-[var(--dashboard-bg-light)]"
          disabled={isSwitching}
        >
          <Building2 className="h-4 w-4" />
          <span className="hidden sm:inline max-w-[200px] truncate">
            {currentCompany.name}
          </span>
          <ChevronDown className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuLabel>Empresas</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {companies.map((company) => (
          <DropdownMenuItem
            key={company.id}
            onClick={() => switchCompany(company.id)}
            disabled={isSwitching || company.id === currentCompany.id}
            className="flex flex-col items-start gap-1 py-3 cursor-pointer"
          >
            <div className="flex items-center justify-between w-full">
              <span className="font-medium">{company.name}</span>
              {company.id === currentCompany.id && (
                <Check className="h-4 w-4 text-[#00C8DC]" />
              )}
              {isSwitching && company.id === currentCompany.id && (
                <Loader2 className="h-4 w-4 animate-spin" />
              )}
            </div>
            {company.cnpj && (
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span>{maskCNPJ(company.cnpj)}</span>
                <span>•</span>
                <span>{getRoleLabel(company.role)}</span>
              </div>
            )}
          </DropdownMenuItem>
        ))}
        {companies.length === 0 && (
          <DropdownMenuItem disabled className="text-muted-foreground">
            Nenhuma empresa disponível
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

