import type { Organization } from "@/types/organization";
import { getPreferences } from "@/hooks/use-organizations";

export async function fetchUserOrganizations(userId: string): Promise<Organization[]> {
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

export function getOrganizationRedirectPath(organizations: Organization[]): string {
  if (organizations.length === 0) {
    return "/no-organization";
  }

  if (organizations.length === 1) {
    const org = organizations[0];
    if (typeof window !== "undefined") {
      localStorage.setItem("current_organization_id", org.id);
    }
    return `/${org.id}/dashboard`;
  }

  if (typeof window !== "undefined") {
    const preferences = getPreferences();
    const savedOrgId = preferences.rememberChoice
      ? preferences.lastSelectedOrganizationId
      : null;

    if (savedOrgId) {
      const savedOrg = organizations.find((org) => org.id === savedOrgId);
      if (savedOrg) {
        localStorage.setItem("current_organization_id", savedOrgId);
        return `/${savedOrg.id}/dashboard`;
      }
    }
  }

  return "/select-organization";
}

