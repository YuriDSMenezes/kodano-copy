"use client";

import { useOrganizationList, useOrganization, useClerk } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Organization } from "@/types/organization";

export function useClerkOrganizations() {
  const { userMemberships, isLoaded: listLoaded } = useOrganizationList({
    userMemberships: {
      infinite: true,
    },
  });
  
  const { organization, isLoaded: orgLoaded } = useOrganization();
  const { setActive } = useClerk();
  const router = useRouter();
  
  const [isSwitching, setIsSwitching] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isLoading = !listLoaded || !orgLoaded;

  const switchCompany = async (orgId: string) => {
    if (isSwitching || organization?.id === orgId) return;

    setIsSwitching(true);
    setError(null);

    try {
      await setActive({ organization: orgId });
      router.push(`/${orgId}/dashboard`);
      router.refresh();
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Erro ao trocar empresa";
      setError(errorMessage);
      console.error("Erro ao trocar empresa:", err);
      throw err;
    } finally {
      setIsSwitching(false);
    }
  };

  const mapClerkOrganization = (clerkOrg: any, membership?: any): Organization => {
    const roleMap: Record<string, Organization["role"]> = {
      "org:admin": "admin",
      "org:member": "operational",
      "admin": "admin",
      "member": "operational",
    };

    const membershipData = membership || clerkOrg.membership;
    const clerkRole = membershipData?.role || clerkOrg.publicMetadata?.role || "org:member";
    const mappedRole = roleMap[clerkRole] || "operational";

    return {
      id: clerkOrg.id,
      name: clerkOrg.name,
      cnpj: clerkOrg.publicMetadata?.cnpj || "",
      role: mappedRole,
      status: (clerkOrg.publicMetadata?.status as Organization["status"]) || "active",
      isFavorite: clerkOrg.publicMetadata?.isFavorite === true,
    };
  };

  const companies = userMemberships?.data?.map((item: any) => 
    mapClerkOrganization(item.organization, item.membership)
  ) || [];

  const currentCompany = organization ? mapClerkOrganization(organization) : null;

  return {
    companies,
    currentCompany,
    isLoading,
    isSwitching,
    error,
    switchCompany,
    refresh: () => {
      router.refresh();
    },
  };
}

