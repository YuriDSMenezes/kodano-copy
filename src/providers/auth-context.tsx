"use client";

import { createContext, useContext, ReactNode } from "react";
import { useAuth } from "@/app/sign-in/hooks/use-auth";
import { useMfa } from "@/app/sign-in/hooks/use-mfa";

type AuthContextType = ReturnType<typeof useAuth> & {
  mfa: ReturnType<typeof useMfa>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const auth = useAuth();
  const mfa = useMfa(auth.signIn);
  
  return (
    <AuthContext.Provider value={{ ...auth, mfa }}>{children}</AuthContext.Provider>
  );
}

export function useAuthContext() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuthContext must be used within an AuthProvider");
  }
  return context;
}

