export type OrganizationStatus = "active" | "pending" | "suspended";

export type OrganizationRole = "admin" | "financial" | "operational" | "viewer";

export interface Organization {
  id: string;
  name: string;
  cnpj: string;
  role: OrganizationRole;
  status: OrganizationStatus;
  isFavorite?: boolean;
}

export interface OrganizationState {
  currentOrganization: Organization | null;
  organizations: Organization[];
  isLoading: boolean;
  error: string | null;
}

export interface OrganizationPreferences {
  favoriteOrganizationId: string | null;
  rememberChoice: boolean;
  lastSelectedOrganizationId: string | null;
}

