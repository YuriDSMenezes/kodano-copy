"use client";

import * as React from "react";
import { Building2, Star, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { maskCNPJ, getRoleLabel, getStatusLabel } from "@/hooks/use-organizations";
import type { Organization } from "@/types/organization";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface CompanyListCardProps {
  company: Organization;
  onSelect: (company: Organization) => void;
  isSelected?: boolean;
}

export function CompanyListCard({ company, onSelect, isSelected }: CompanyListCardProps) {
  const [isFavorite, setIsFavorite] = React.useState(company.isFavorite || false);

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsFavorite(!isFavorite);
  };

  const handleSelect = () => {
    onSelect(company);
  };

  return (
    <div
      className={`group relative rounded-lg border bg-card p-6 transition-all hover:shadow-md cursor-pointer ${
        isSelected ? "ring-2 ring-primary" : ""
      }`}
      onClick={handleSelect}
    >
      <button
        onClick={handleToggleFavorite}
        className="absolute top-4 right-4 text-muted-foreground hover:text-yellow-500 transition-colors"
        aria-label={isFavorite ? "Remover dos favoritos" : "Adicionar aos favoritos"}
      >
        <Star
          className={`h-5 w-5 ${isFavorite ? "fill-yellow-500 text-yellow-500" : ""}`}
        />
      </button>

      <div className="mb-4">
        <div className="flex items-start gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
            <Building2 className="h-6 w-6 text-primary" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-lg mb-1">{company.name}</h3>
            {company.cnpj && (
              <p className="text-sm text-muted-foreground">{maskCNPJ(company.cnpj)}</p>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        <Badge variant="secondary" className="bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300">
          PERMISSÃO: {getRoleLabel(company.role)}
        </Badge>
        <Badge variant="secondary" className="bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300">
          CONTAS: Todas
        </Badge>
        <Badge variant="secondary" className="bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300">
          VERSÃO: 2.0
        </Badge>
        <Badge
          variant={
            company.status === "active"
              ? "default"
              : company.status === "pending"
              ? "secondary"
              : "destructive"
          }
        >
          {getStatusLabel(company.status)}
        </Badge>
      </div>

      <div className="flex items-center justify-between pt-4 border-t">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" onClick={(e) => e.stopPropagation()}>
              VER CONTAS
              <ChevronDown className="ml-2 h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>Conta 1</DropdownMenuItem>
            <DropdownMenuItem>Conta 2</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}

