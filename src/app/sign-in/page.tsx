"use client";

import { useEffect } from "react";
import { LoginForm } from "@/components/auth/login-form";
import { MfaForm } from "@/components/auth/mfa-form";
import { useRouter } from "next/navigation";
import { AuthProvider, useAuthContext } from "@/providers/auth-context";
import { useAuth } from "@/hooks/use-auth";

function SignInContent() {
  const router = useRouter();
  const { state } = useAuthContext();
 const { userData, isLoaded } = useAuth();
  useEffect(() => {
    console.log(isLoaded);
    console.log(userData);
    if(isLoaded && userData) {
      router.push("/dashboard");
    }
  }, [state, isLoaded, userData, router]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F5F7F8] px-4 dark:bg-background">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-[#25313F] dark:text-foreground">
            Kodano
          </h1>
        </div>
        {state.needsMfa ? (
          <MfaForm
            onCancel={() => {
              window.location.reload();
            }}
          />
        ) : (
          <LoginForm />
        )}
      </div>
    </div>
  );
}

export default function SignInPage() {
  return (
    <AuthProvider>
      <SignInContent />
    </AuthProvider>
  );
}

