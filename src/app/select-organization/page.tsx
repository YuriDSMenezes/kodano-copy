"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@clerk/nextjs";
import { OrganizationProvider, useOrganizationContext } from "@/providers/organization-provider";
import { OrganizationSelector } from "@/components/organization/organization-selector";
import { NoOrganizationError } from "@/components/organization/no-organization-error";
import { Loader2 } from "lucide-react";

function SelectOrganizationContent() {
  const router = useRouter();
  const { isLoaded, userId } = useAuth();
  const { organizations, isLoading } = useOrganizationContext();

  useEffect(() => {
    if (!isLoaded) return;
    
    if (!userId) {
      router.push("/sign-in");
      return;
    }
  }, [isLoaded, userId, router]);

  if (!isLoaded || isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center space-y-4">
          <Loader2 className="h-8 w-8 animate-spin mx-auto text-[#00C8DC]" />
          <p className="text-muted-foreground">Carregando...</p>
        </div>
      </div>
    );
  }

  if (!userId) {
    return null;
  }

  if (organizations.length === 0 && !isLoading) {
    return <NoOrganizationError />;
  }

  return <OrganizationSelector />;
}

export default function SelectOrganizationPage() {
  return (
    <OrganizationProvider>
      <SelectOrganizationContent />
    </OrganizationProvider>
  );
}
