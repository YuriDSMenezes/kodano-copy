"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuthContext } from "@/providers/auth-context";

interface MfaFormProps {
  onCancel: () => void;
}

export function MfaForm({ onCancel }: MfaFormProps) {
  const { mfa } = useAuthContext();
  const { verifyMfa, prepareMfa, state, clearError, getAvailableStrategies } = mfa;
  const [code, setCode] = useState("");
  const strategies = getAvailableStrategies();
  
  const defaultStrategy = strategies[0]?.strategy || "totp";
  const [strategy, setStrategy] = useState<"totp" | "phone_code" | "email_code">(defaultStrategy);

  useEffect(() => {
    if (strategy !== "totp" && !state.codeSent && !state.sendingCode) {
      prepareMfa(strategy);
    }
  }, [strategy]);

  const handleStrategyChange = (newStrategy: "totp" | "phone_code" | "email_code") => {
    setStrategy(newStrategy);
    setCode("");
    clearError();
  };

  const handleResendCode = () => {
    if (strategy !== "totp") {
      prepareMfa(strategy);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    await verifyMfa(code, strategy);
  };

  return (
    <div className="w-full space-y-4">
      <div className="space-y-2">
        <h2 className="text-xl font-semibold text-foreground">
          Verificação em duas etapas
        </h2>
        <p className="text-sm text-muted-foreground">
          {strategy === "totp"
            ? "Digite o código do seu aplicativo autenticador"
            : strategy === "phone_code"
              ? "Digite o código enviado por SMS"
              : "Digite o código enviado por e-mail"}
        </p>
      </div>

      {strategies.length > 1 && (
        <div className="space-y-2">
          <Label>Método de verificação</Label>
          <div className="flex gap-2 flex-wrap">
            {strategies.map((s) => (
              <Button
                key={s.strategy}
                type="button"
                variant={strategy === s.strategy ? "default" : "outline"}
                onClick={() => handleStrategyChange(s.strategy)}
                disabled={state.sendingCode}
                className={
                  strategy === s.strategy
                    ? "bg-[#00C8DC] hover:bg-[#00aec0] text-[#25313F]"
                    : ""
                }
              >
                {s.label}
              </Button>
            ))}
          </div>
        </div>
      )}

      {state.sendingCode && (
        <div className="rounded-md bg-blue-500/10 border border-blue-500/20 p-3 text-blue-700 dark:text-blue-300 text-sm">
          Enviando código...
        </div>
      )}

      {state.codeSent && strategy !== "totp" && (
        <div className="rounded-md bg-green-500/10 border border-green-500/20 p-3 text-green-700 dark:text-green-300 text-sm">
          Código enviado! Verifique seu {strategy === "phone_code" ? "SMS" : "e-mail"}.
          <Button
            type="button"
            variant="link"
            onClick={handleResendCode}
            disabled={state.sendingCode}
            className="ml-2 h-auto p-0 text-green-700 dark:text-green-300 underline"
          >
            Reenviar código
          </Button>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="mfa-code">Código de verificação</Label>
          <Input
            id="mfa-code"
            type="text"
            value={code}
            onChange={(e) => {
              const value = e.target.value.replace(/\D/g, "").slice(0, 6);
              setCode(value);
              clearError();
            }}
            placeholder="000000"
            maxLength={6}
            className="text-center text-lg tracking-widest"
            autoComplete="one-time-code"
            disabled={state.isLoading || state.sendingCode}
          />
        </div>

        {state.error && (
          <div className="rounded-md bg-destructive/10 border border-destructive/20 p-3 text-destructive text-sm">
            {state.error.message}
          </div>
        )}

        <div className="flex gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            disabled={state.isLoading || state.sendingCode}
            className="flex-1"
          >
            Voltar
          </Button>
          <Button
            type="submit"
            disabled={state.isLoading || code.length !== 6 || state.sendingCode}
            className="flex-1 bg-[#00C8DC] hover:bg-[#00aec0] text-[#25313F] font-medium"
          >
            {state.isLoading ? "Verificando..." : "Verificar"}
          </Button>
        </div>
      </form>
    </div>
  );
}

