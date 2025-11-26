"use client";

import { createContext, useContext, ReactNode, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import type { Organization } from "@/types/organization";
import { useOrganizations } from "@/hooks/use-organizations";
import { useCurrentOrganization } from "@/hooks/use-current-organization";

type OrganizationContextType = {
  organizations: Organization[];
  currentOrganization: Organization | null;
  isLoading: boolean;
  error: string | null;
  setCurrentOrganization: (org: Organization, rememberChoice?: boolean) => void;
  setFavoriteOrganization: (organizationId: string, isFavorite: boolean) => void;
  refreshOrganizations: () => Promise<void>;
};

const OrganizationContext = createContext<OrganizationContextType | undefined>(undefined);

export function OrganizationProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const {
    organizations,
    isLoading: orgsLoading,
    error: orgsError,
    setFavoriteOrganization,
    refreshOrganizations,
  } = useOrganizations();
  
  const {
    currentOrganization,
    isLoading: currentLoading,
    setCurrentOrganizationId,
  } = useCurrentOrganization();

  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    if (organizations.length > 0 && currentOrganization) {
      const updated = organizations.find((org) => org.id === currentOrganization.id);
      if (updated && updated !== currentOrganization) {
        setCurrentOrganizationId(updated, false);
      }
    }
    setIsInitialized(true);
  }, [organizations, currentOrganization, setCurrentOrganizationId]);

  const setCurrentOrganization = (org: Organization, rememberChoice: boolean = false) => {
    setCurrentOrganizationId(org, rememberChoice);
  };

  const isLoading = orgsLoading || currentLoading || !isInitialized;

  return (
    <OrganizationContext.Provider
      value={{
        organizations,
        currentOrganization,
        isLoading,
        error: orgsError,
        setCurrentOrganization,
        setFavoriteOrganization,
        refreshOrganizations,
      }}
    >
      {children}
    </OrganizationContext.Provider>
  );
}

export function useOrganizationContext() {
  const context = useContext(OrganizationContext);
  if (context === undefined) {
    throw new Error("useOrganizationContext must be used within an OrganizationProvider");
  }
  return context;
}

