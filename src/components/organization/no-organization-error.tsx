"use client";

import { Button } from "@/components/ui/button";
import { AlertCircle, Mail } from "lucide-react";
import Link from "next/link";

export function NoOrganizationError() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F5F7F8] px-4 dark:bg-background">
      <div className="w-full max-w-md space-y-6 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10">
          <AlertCircle className="h-8 w-8 text-destructive" />
        </div>
        
        <div className="space-y-2">
          <h1 className="text-2xl font-bold text-[#25313F] dark:text-foreground">
            Nenhuma organização encontrada
          </h1>
          <p className="text-muted-foreground">
            Você ainda não está vinculado a nenhuma organização.
          </p>
        </div>

        <div className="rounded-lg border border-border bg-card p-6 text-left">
          <div className="flex items-start gap-3">
            <Mail className="mt-0.5 h-5 w-5 text-muted-foreground" />
            <div className="space-y-1">
              <p className="font-medium text-foreground">Próximos passos</p>
              <p className="text-sm text-muted-foreground">
                Contate o suporte ou seu administrador para obter acesso a uma organização.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <Button
            asChild
            className="w-full bg-[#00C8DC] hover:bg-[#00aec0] text-[#25313F] font-medium"
          >
            <Link href="/sign-in">Voltar para login</Link>
          </Button>
          
          <Button
            variant="outline"
            onClick={() => window.location.reload()}
            className="w-full"
          >
            Tentar novamente
          </Button>
        </div>
      </div>
    </div>
  );
}


