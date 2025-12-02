"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSignIn, type SignInResource } from "@clerk/nextjs";

export type MfaError = {
  code: string;
  message: string;
};

export type MfaState = {
  isLoading: boolean;
  error: MfaError | null;
  codeSent: boolean;
  sendingCode: boolean;
};

export function useMfa(signInInstance?: SignInResource | null) {
  const router = useRouter();
  const clerkSignIn = useSignIn();
  const signIn = signInInstance || clerkSignIn.signIn;
  const isLoaded = signInInstance ? !!signInInstance : clerkSignIn.isLoaded;
  const setActive = clerkSignIn.setActive;
  const [state, setState] = useState<MfaState>({
    isLoading: false,
    error: null,
    codeSent: false,
    sendingCode: false,
  });

  const prepareMfa = async (strategy: "totp" | "phone_code" | "email_code" = "totp") => {
    if (!isLoaded || !signIn) {
      return;
    }

    if (strategy === "totp") {
      return;
    }

    setState((prev) => ({ ...prev, sendingCode: true, error: null }));

    try {
      await signIn.prepareSecondFactor({
        strategy,
      });
      setState((prev) => ({ ...prev, codeSent: true, sendingCode: false }));
    } catch (err: unknown) {
      let error: MfaError = {
        code: "unknown",
        message: "Erro ao enviar código. Tente novamente.",
      };

      if (err instanceof Error && (err as any).errors) {
        const clerkError = (err as any).errors[0];
        error = {
          code: clerkError?.code || "send_failed",
          message: clerkError?.message || "Erro ao enviar código. Tente novamente.",
        };
      }

      setState((prev) => ({
        ...prev,
        sendingCode: false,
        codeSent: false,
        error,
      }));
    }
  };

  const verifyMfa = async (code: string, strategy: "totp" | "phone_code" | "email_code" = "totp") => {
    if (!isLoaded || !signIn) {
      return;
    }

    setState((prev) => ({
      ...prev,
      isLoading: true,
      error: null,
    }));

    try {
      const result = await signIn.attemptSecondFactor({
        strategy,
        code,
      });

      if (result.status === "complete" && setActive) {
        await setActive({ session: result.createdSessionId });
        router.push(`/${result.organization.id}/dashboard`);
        return;
      }
    } catch (err: any) {
      let error: MfaError = {
        code: "unknown",
        message: "Código inválido. Tente novamente.",
      };

      if (err.errors) {
        const clerkError = err.errors[0];
        error = {
          code: clerkError?.code || "invalid_code",
          message: clerkError?.message || "Código inválido. Tente novamente.",
        };
      }

      setState((prev) => ({
        ...prev,
        isLoading: false,
        error,
      }));
    }
  };

  const clearError = () => {
    setState((prev) => ({ ...prev, error: null }));
  };

  const getAvailableStrategies = () => {
    if (!signIn?.supportedSecondFactors) {
      return [];
    }

    const uniqueStrategies = new Map<
      string,
      { strategy: "totp" | "phone_code" | "email_code"; label: string }
    >();

    signIn.supportedSecondFactors.forEach((factor) => {
      const strategy = factor.strategy as "totp" | "phone_code" | "email_code";
      if (!uniqueStrategies.has(strategy)) {
        uniqueStrategies.set(strategy, {
          strategy,
          label:
            strategy === "totp"
              ? "Aplicativo autenticador"
              : strategy === "phone_code"
                ? "SMS"
                : "E-mail",
        });
      }
    });

    return Array.from(uniqueStrategies.values());
  };

  return {
    verifyMfa,
    prepareMfa,
    clearError,
    state,
    isLoaded,
    getAvailableStrategies,
  };
}

