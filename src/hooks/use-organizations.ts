"use client";

import { useState, useEffect } from "react";
import { useUser } from "@clerk/nextjs";
import type { Organization, OrganizationPreferences } from "@/types/organization";

const STORAGE_KEY_ORGANIZATIONS = "user_organizations";
const STORAGE_KEY_PREFERENCES = "organization_preferences";

async function fetchUserOrganizations(userId: string): Promise<Organization[]> {
  // const response = await fetch(`/api/organizations?userId=${userId}`);
  
  return [
    {
      id: "org_1",
      name: "Empresa ABC Ltda",
      cnpj: "12345678000190",
      role: "admin",
      status: "active",
    },
    {
      id: "org_2",
      name: "Comércio XYZ S.A.",
      cnpj: "98765432000110",
      role: "financial",
      status: "active",
    },
  ];
}

export function useOrganizations() {
  const { user, isLoaded } = useUser();
  const [organizations, setOrganizations] = useState<Organization[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isLoaded || !user) {
      setIsLoading(false);
      return;
    }

    const loadOrganizations = async () => {
      try {
        setIsLoading(true);
        setError(null);
        
        const cached = localStorage.getItem(STORAGE_KEY_ORGANIZATIONS);
        if (cached) {
          const cachedOrgs = JSON.parse(cached);
          setOrganizations(cachedOrgs);
        }

        const orgs = await fetchUserOrganizations(user.id);
        
        const preferences = getPreferences();
        const orgsWithFavorites = orgs.map((org) => ({
          ...org,
          isFavorite: org.id === preferences.favoriteOrganizationId,
        }));

        const sortedOrgs = orgsWithFavorites.sort((a, b) => {
          if (a.isFavorite && !b.isFavorite) return -1;
          if (!a.isFavorite && b.isFavorite) return 1;
          return a.name.localeCompare(b.name);
        });

        setOrganizations(sortedOrgs);
        
        localStorage.setItem(STORAGE_KEY_ORGANIZATIONS, JSON.stringify(sortedOrgs));
      } catch (err) {
        setError(err instanceof Error ? err.message : "Erro ao carregar organizações");
      } finally {
        setIsLoading(false);
      }
    };

    loadOrganizations();
  }, [isLoaded, user]);

  const setFavoriteOrganization = (organizationId: string, isFavorite: boolean) => {
    const updated = organizations.map((org) =>
      org.id === organizationId ? { ...org, isFavorite } : org
    );

    const sorted = updated.sort((a, b) => {
      if (a.isFavorite && !b.isFavorite) return -1;
      if (!a.isFavorite && b.isFavorite) return 1;
      return a.name.localeCompare(b.name);
    });

    setOrganizations(sorted);
    localStorage.setItem(STORAGE_KEY_ORGANIZATIONS, JSON.stringify(sorted));

    const preferences = getPreferences();
    preferences.favoriteOrganizationId = isFavorite ? organizationId : null;
    savePreferences(preferences);
  };

  const refreshOrganizations = async () => {
    if (!user) return;
    
    try {
      setIsLoading(true);
      setError(null);
      const orgs = await fetchUserOrganizations(user.id);
      const preferences = getPreferences();
      const orgsWithFavorites = orgs.map((org) => ({
        ...org,
        isFavorite: org.id === preferences.favoriteOrganizationId,
      }));
      const sortedOrgs = orgsWithFavorites.sort((a, b) => {
        if (a.isFavorite && !b.isFavorite) return -1;
        if (!a.isFavorite && b.isFavorite) return 1;
        return a.name.localeCompare(b.name);
      });
      setOrganizations(sortedOrgs);
      localStorage.setItem(STORAGE_KEY_ORGANIZATIONS, JSON.stringify(sortedOrgs));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao atualizar organizações");
    } finally {
      setIsLoading(false);
    }
  };

  return {
    organizations,
    isLoading,
    error,
    setFavoriteOrganization,
    refreshOrganizations,
  };
}

export function getPreferences(): OrganizationPreferences {
  if (typeof window === "undefined") {
    return {
      favoriteOrganizationId: null,
      rememberChoice: false,
      lastSelectedOrganizationId: null,
    };
  }

  const stored = localStorage.getItem(STORAGE_KEY_PREFERENCES);
  if (!stored) {
    return {
      favoriteOrganizationId: null,
      rememberChoice: false,
      lastSelectedOrganizationId: null,
    };
  }

  return JSON.parse(stored);
}

export function savePreferences(preferences: OrganizationPreferences): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY_PREFERENCES, JSON.stringify(preferences));
}

export function maskCNPJ(cnpj: string): string {
  const numbers = cnpj.replace(/\D/g, "");
  
  if (numbers.length === 14) {
    return `${numbers.slice(0, 2)}.${numbers.slice(2, 5)}.${numbers.slice(5, 8)}/${numbers.slice(8, 12)}-${numbers.slice(12, 14)}`;
  }
  
  return cnpj;
}

export function getRoleLabel(role: OrganizationRole): string {
  const labels: Record<OrganizationRole, string> = {
    admin: "Administrador",
    financial: "Financeiro",
    operational: "Operacional",
    viewer: "Visualizador",
  };
  return labels[role];
}

export function getStatusLabel(status: OrganizationStatus): string {
  const labels: Record<OrganizationStatus, string> = {
    active: "Ativo",
    pending: "Em análise",
    suspended: "Suspenso",
  };
  return labels[status];
}

