"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSignIn } from "@clerk/nextjs";

export type AuthError = {
  code: string;
  message: string;
};

export type AuthState = {
  isLoading: boolean;
  error: AuthError | null;
  needsEmailVerification: boolean;
  needsMfa: boolean;
  emailToVerify: string;
  userData: any | null;
};

export function useAuth() {
  const router = useRouter();
  const { isLoaded, signIn, setActive } = useSignIn();
  const [state, setState] = useState<AuthState>({
    isLoading: false,
    error: null,
    needsEmailVerification: false,
    needsMfa: false,
    emailToVerify: "",
    userData: null,
  });

  const signInUser = async (identifier: string, password: string) => {
    if (!isLoaded || !signIn) {
      return;
    }

    setState({
      isLoading: true,
      error: null,
      needsEmailVerification: false,
      needsMfa: false,
      emailToVerify: "",
      userData: null,
    });

    try {
      const result = await signIn.create({
        identifier,
        password,   
      });

      if (result.status === "needs_email_verification" as any) {
        setState({
          isLoading: false,
          error: null,
          needsEmailVerification: true,
          needsMfa: false,
          emailToVerify: identifier,
          userData: null,
        });
        return;
      }

      if (result.status === "needs_second_factor") {
        setState({
          isLoading: false,
          error: null,
          needsEmailVerification: false,
          needsMfa: true,
          emailToVerify: "",
          userData: null,
        });
        return;
      }

      if (result.status === "complete") {
        await setActive({ session: result.createdSessionId });
        
        router.push("/select-organization");
        
        setState({
          isLoading: false,
          error: null,
          needsEmailVerification: false,
          needsMfa: false,
          emailToVerify: "",
          userData: result.userData,
        });
        return;
      }
    } catch (err: unknown) {
      let error: AuthError = {
        code: "unknown",
        message: "Erro ao fazer login. Tente novamente.",
      };

      if (err && typeof err === "object" && "errors" in err) {
        const clerkError = (err as any).errors[0];

        if (clerkError?.code === "form_identifier_not_found") {
          error = {
            code: "invalid_credentials",
            message: "Credenciais inválidas. Verifique seu e-mail e senha.",
          };
        } else if (clerkError?.code === "form_password_incorrect") {
          error = {
            code: "invalid_password",
            message: "Senha incorreta. Tente novamente.",
          };
        } else if (clerkError?.code === "form_email_address_not_verified") {
          setState({
            isLoading: false,
            error: null,
            needsEmailVerification: true,
            needsMfa: false,
            emailToVerify: identifier,
            userData: null,
          });
          return;
        } else if (clerkError?.code === "session_exists") {
          await setActive({ session: signIn.id });
          router.push("/select-organization");
          setState({
            isLoading: false,
            error: null,
            needsEmailVerification: false,
            needsMfa: false,
            emailToVerify: "",
            userData: null,
          });
          return;
        } else if (clerkError?.code === "form_param_format_invalid") {
          error = {
            code: "invalid_format",
            message: "Formato de e-mail inválido.",
          };
        } else {
          error = {
            code: clerkError?.code || "unknown",
            message: clerkError?.message || "Erro ao fazer login. Tente novamente.",
          };
        }
      }

      setState({
        isLoading: false,
        error,
        needsEmailVerification: false,
        needsMfa: false,
        emailToVerify: "",
        userData: null,
      });
    }
  };

  const clearError = () => {
    setState((prev) => ({ ...prev, error: null }));
  };

  const clearEmailVerification = () => {
    setState((prev) => ({
      ...prev,
      needsEmailVerification: false,
      emailToVerify: "",
    }));
  };

  return {
    signInUser,
    clearError,
    clearEmailVerification,
    state,
    isLoaded,
    signIn,
    userData: state.userData,
  };
}

