"use client";

import { useState } from "react";
import { useSignIn } from "@clerk/nextjs";
import { useClerk } from "@clerk/nextjs";

export type PasswordResetError = {
  code: string;
  message: string;
};

export type PasswordResetState = {
  isLoading: boolean;
  error: PasswordResetError | null;
  success: boolean;
  message: string;
  emailSent: boolean;
};

export function usePasswordReset() {
  const { isLoaded, signIn } = useSignIn();
  const { signOut } = useClerk();
  const [state, setState] = useState<PasswordResetState>({
    isLoading: false,
    error: null,
    success: false,
    message: "",
    emailSent: false,
  });

  const requestPasswordReset = async (email: string) => {
    if (!isLoaded || !signIn) {
      return;
    }

    setState({
      isLoading: true,
      error: null,
      success: false,
      message: "",
      emailSent: false,
    });

    try {
      await signIn.create({
        strategy: "reset_password_email_code",
        identifier: email,
      });

      setState({
        isLoading: false,
        error: null,
        success: true,
        message: "E-mail de recuperação enviado. Verifique sua caixa de entrada.",
        emailSent: true,
      });
    } catch (err: unknown) {
      let error: PasswordResetError = {
        code: "unknown",
        message: "Erro ao solicitar recuperação de senha. Tente novamente.",
      };

      if (err instanceof Error && (err as any).errors) {
        const clerkError = (err as any).errors[0];
        error = {
          code: clerkError?.code || "unknown",
          message: clerkError?.message || "Erro ao solicitar recuperação de senha. Tente novamente.",
        };
      }

      setState({
        isLoading: false,
        error,
        success: false,
        message: "",
        emailSent: false,   
      });
    }
  };

  const resetPassword = async (code: string, newPassword: string) => {
    if (!isLoaded || !signIn) {
      return;
    }

    setState({
      isLoading: true,
      error: null,
      success: false,
      message: "",
      emailSent: false,
    });

    try {
      const result = await signIn.attemptFirstFactor({
        strategy: "reset_password_email_code",
        code,
        password: newPassword,
      });

      if (result.status === "complete") {
        setState({
          isLoading: false,
          error: null,
          success: true,
          message: "Senha redefinida com sucesso! Faça login com sua nova senha.",
          emailSent: false,
        });
        await signOut({
            redirectUrl: "/sign-in",
        });
        return;
      }
    } catch (err: unknown) {
      let error: PasswordResetError = {
        code: "unknown",
        message: "Erro ao redefinir senha. Tente novamente.",
      };

      if (err instanceof Error && (err as any).errors) {
        const clerkError = (err as any).errors[0];
        error = {
          code: clerkError?.code || "invalid_code",
          message: clerkError?.message || "Código inválido ou senha não atende aos requisitos.",
        };
      }

      setState({
        isLoading: false,
        error,
        success: false,
        message: "",
        emailSent: false,
      });
    }
  };

  const clearError = () => {
    setState((prev) => ({ ...prev, error: null }));
  };

  const clearSuccess = () => {
    setState((prev) => ({ ...prev, success: false, message: "", emailSent: false }));
  };

  return {
    requestPasswordReset,
    resetPassword,
    clearError,
    clearSuccess,
    state,
    isLoaded,
  };
}

