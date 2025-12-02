"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useOrganizationContext } from "@/providers/organization-provider";
import { OrganizationCard } from "./organization-card";
import { Loader2 } from "lucide-react";
import { getPreferences } from "@/hooks/use-organizations";
import { useClerk } from "@clerk/nextjs";

export function OrganizationSelector() {
  const router = useRouter();
  const { signOut } = useClerk();
  const {
    organizations,
    currentOrganization,
    isLoading,
    error,
    setCurrentOrganization,
    setFavoriteOrganization,
  } = useOrganizationContext();

  useEffect(() => {
    if (!isLoading && organizations.length === 1 && !currentOrganization) {
      const preferences = getPreferences();
      setCurrentOrganization(organizations[0], preferences.rememberChoice);
      router.push(`/${organizations[0].id}/dashboard`);
    }
  }, [organizations, currentOrganization, isLoading, setCurrentOrganization, router]);

  const [selectedOrg, setSelectedOrg] = useState<typeof currentOrganization>(currentOrganization);
  const [rememberChoice, setRememberChoice] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSelect = (org: typeof organizations[0]) => {
    setSelectedOrg(org);
  };

  const handleSubmit = async () => {
    if (!selectedOrg) return;

    setIsSubmitting(true);
    try {
      setCurrentOrganization(selectedOrg, rememberChoice);
      router.push(`/${selectedOrg.id}/dashboard`);
    } catch (error) {
      console.error("Erro ao selecionar organização:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center space-y-4">
          <Loader2 className="h-8 w-8 animate-spin mx-auto text-[#00C8DC]" />
          <p className="text-muted-foreground">Carregando organizações...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <div className="w-full max-w-md text-center space-y-4">
          <div className="rounded-lg border border-destructive/20 bg-destructive/10 p-4">
            <p className="text-destructive">{error}</p>
          </div>
          <Button
            onClick={() => window.location.reload()}
            variant="outline"
            className="w-full"
          >
            Tentar novamente
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F5F7F8] px-4 py-8 dark:bg-background">
      <div className="w-full max-w-2xl space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-[#25313F] dark:text-foreground">
            Selecione uma organização
          </h1>
          <p className="text-muted-foreground">
            Escolha a organização que deseja acessar
          </p>
        </div>

        <div className="space-y-3">
          {organizations.map((org) => (
            <OrganizationCard
              key={org.id}
              organization={org}
              isSelected={selectedOrg?.id === org.id}
              onSelect={handleSelect}
              onToggleFavorite={setFavoriteOrganization}
              showFavoriteCheckbox={true}
              showRememberCheckbox={selectedOrg?.id === org.id}
              onRememberChange={setRememberChoice}
            />
          ))}
        </div>

        <div className="flex gap-3 pt-4">
          <Button
            variant="outline"
            onClick={async () => {
                await signOut({
                    redirectUrl: "/sign-in",
                });
                router.push("/sign-in");
            }}
            className="flex-1"
            disabled={isSubmitting}
          >
            Sair
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={!selectedOrg || isSubmitting}
            className="flex-1 bg-[#00C8DC] hover:bg-[#00aec0] text-[#25313F] font-medium"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Selecionando...
              </>
            ) : (
              "Continuar"
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}

