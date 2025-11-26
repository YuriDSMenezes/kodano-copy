"use client";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Star, Building2 } from "lucide-react";
import type { Organization } from "@/types/organization";
import { maskCNPJ, getRoleLabel, getStatusLabel } from "@/hooks/use-organizations";

interface OrganizationCardProps {
  organization: Organization;
  isSelected: boolean;
  onSelect: (org: Organization) => void;
  onToggleFavorite: (orgId: string, isFavorite: boolean) => void;
  showFavoriteCheckbox?: boolean;
  showRememberCheckbox?: boolean;
  onRememberChange?: (remember: boolean) => void;
}

const roleColors: Record<Organization["role"], string> = {
  admin: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
  financial: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  operational: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  viewer: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200",
};

const statusColors: Record<Organization["status"], string> = {
  active: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  pending: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  suspended: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
};

export function OrganizationCard({
  organization,
  isSelected,
  onSelect,
  onToggleFavorite,
  showFavoriteCheckbox = false,
  showRememberCheckbox = false,
  onRememberChange,
}: OrganizationCardProps) {
  return (
    <div
      className={`relative rounded-lg border-2 p-4 transition-all cursor-pointer ${
        isSelected
          ? "border-[#00C8DC] bg-[#00C8DC]/5"
          : "border-border hover:border-[#00C8DC]/50 bg-card"
      }`}
      onClick={() => onSelect(organization)}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 space-y-3">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#00C8DC]/10">
              <Building2 className="h-5 w-5 text-[#00C8DC]" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-foreground">{organization.name}</h3>
                {organization.isFavorite && (
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                )}
              </div>
              <p className="text-sm text-muted-foreground">
                CNPJ: {maskCNPJ(organization.cnpj)}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <span
              className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${roleColors[organization.role]}`}
            >
              {getRoleLabel(organization.role)}
            </span>
            <span
              className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${statusColors[organization.status]}`}
            >
              {getStatusLabel(organization.status)}
            </span>
          </div>

          {(showFavoriteCheckbox || showRememberCheckbox) && (
            <div className="flex flex-col gap-2 pt-2 border-t border-border">
              {showFavoriteCheckbox && (
                <label className="flex items-center gap-2 cursor-pointer">
                  <Checkbox
                    checked={organization.isFavorite || false}
                    onCheckedChange={(checked) =>
                      onToggleFavorite(organization.id, checked === true)
                    }
                    onClick={(e) => e.stopPropagation()}
                  />
                  <span className="text-sm text-muted-foreground">
                    Marcar como favorita
                  </span>
                </label>
              )}
              {showRememberCheckbox && onRememberChange && (
                <label className="flex items-center gap-2 cursor-pointer">
                  <Checkbox
                    onCheckedChange={(checked) => onRememberChange(checked === true)}
                    onClick={(e) => e.stopPropagation()}
                  />
                  <span className="text-sm text-muted-foreground">
                    Lembrar esta escolha
                  </span>
                </label>
              )}
            </div>
          )}
        </div>

        <Button
          onClick={(e) => {
            e.stopPropagation();
            onSelect(organization);
          }}
          className={`shrink-0 ${
            isSelected
              ? "bg-[#00C8DC] hover:bg-[#00aec0] text-[#25313F]"
              : "bg-[#00C8DC] hover:bg-[#00aec0] text-[#25313F]"
          }`}
        >
          {isSelected ? "Selecionado" : "Selecionar"}
        </Button>
      </div>
    </div>
  );
}


