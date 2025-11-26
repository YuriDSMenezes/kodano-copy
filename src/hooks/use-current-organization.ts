"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import type { Organization } from "@/types/organization";
import { getPreferences, savePreferences } from "./use-organizations";

const STORAGE_KEY_CURRENT_ORG = "current_organization_id";

export function useCurrentOrganization() {
  const router = useRouter();
  const [currentOrganization, setCurrentOrganization] = useState<Organization | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadCurrentOrganization = () => {
      try {
        const orgId = localStorage.getItem(STORAGE_KEY_CURRENT_ORG);
        if (orgId) {
          const cached = localStorage.getItem("user_organizations");
          if (cached) {
            const orgs: Organization[] = JSON.parse(cached);
            const org = orgs.find((o) => o.id === orgId);
            if (org) {
              setCurrentOrganization(org);
            }
          }
        }
      } catch (error) {
        console.error("Erro ao carregar organização atual:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadCurrentOrganization();
  }, []);

  const setCurrentOrganizationId = (organization: Organization, rememberChoice: boolean = false) => {
    setCurrentOrganization(organization);
    localStorage.setItem(STORAGE_KEY_CURRENT_ORG, organization.id);

    if (rememberChoice) {
      const preferences = getPreferences();
      preferences.rememberChoice = true;
      preferences.lastSelectedOrganizationId = organization.id;
      savePreferences(preferences);
    }
  };

  const clearCurrentOrganization = () => {
    setCurrentOrganization(null);
    localStorage.removeItem(STORAGE_KEY_CURRENT_ORG);
  };

  const getCurrentOrganizationId = (): string | null => {
    if (typeof window === "undefined") return null;
    return localStorage.getItem(STORAGE_KEY_CURRENT_ORG);
  };

  return {
    currentOrganization,
    isLoading,
    setCurrentOrganizationId,
    clearCurrentOrganization,
    getCurrentOrganizationId,
  };
}

