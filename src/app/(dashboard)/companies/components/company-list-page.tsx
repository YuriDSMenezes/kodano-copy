"use client";

import * as React from "react";
import { Building2, Loader2 } from "lucide-react";
import { useClerkOrganizations } from "@/hooks/use-clerk-organizations";
import { CompanyListCard } from "./company-list-card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { redirect } from "next/navigation";

export function CompanyListPage() {
  const { companies, isLoading, switchCompany } = useClerkOrganizations();
  const [selectedVersion, setSelectedVersion] = React.useState<string>("all");

  const filteredCompanies = React.useMemo(() => {
    if (selectedVersion === "all") return companies;
    return companies;
  }, [companies, selectedVersion]);

  const handleSelectCompany = async (company: typeof companies[0]) => {
    await switchCompany(company.id);
    redirect(`/${company.id}/dashboard`);
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center space-y-4">
          <Loader2 className="h-8 w-8 animate-spin mx-auto text-[#00C8DC]" />
          <p className="text-muted-foreground">Carregando empresas...</p>
        </div>
      </div>
    );
  }

  if (companies.length === 0) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center space-y-4">
          <Building2 className="h-12 w-12 mx-auto text-muted-foreground" />
          <h2 className="text-2xl font-semibold">Nenhuma empresa encontrada</h2>
          <p className="text-muted-foreground">
            Você não está vinculado a nenhuma empresa no momento.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Empresas</h1>
      </div>

      <Tabs value={selectedVersion} onValueChange={setSelectedVersion}>
        <TabsList>
          <TabsTrigger value="all">Tudo</TabsTrigger>
          <TabsTrigger value="2.0">Empresas 2.0</TabsTrigger>
          <TabsTrigger value="1.0">Empresas 1.0</TabsTrigger>
        </TabsList>

        <TabsContent value={selectedVersion} className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCompanies.map((company) => (
              <CompanyListCard
                key={company.id}
                company={company}
                onSelect={handleSelectCompany}
              />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

