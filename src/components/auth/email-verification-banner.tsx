"use client";

import { useState } from "react";
import { useClerk } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

interface EmailVerificationBannerProps {
  email: string;
  onDismiss?: () => void;
}

export function EmailVerificationBanner({
  email,
  onDismiss,
}: EmailVerificationBannerProps) {
  const { user } = useClerk();
  const [isResending, setIsResending] = useState(false);
  const [resendSuccess, setResendSuccess] = useState(false);

  const handleResendVerification = async () => {
    if (!user) return;

    setIsResending(true);
    try {
      await user.requestEmailVerification();
      setResendSuccess(true);
      setTimeout(() => {
        setResendSuccess(false);
      }, 3000);
    } catch (error) {
      console.error("Erro ao reenviar verificação:", error);
    } finally {
      setIsResending(false);
    }
  };

  return (
    <div className="mb-4 rounded-md border border-yellow-500/20 bg-yellow-500/10 p-4">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
            E-mail não verificado
          </h3>
          <p className="mt-1 text-sm text-yellow-700 dark:text-yellow-300">
            Por favor, verifique seu e-mail ({email}) antes de continuar.
          </p>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleResendVerification}
            disabled={isResending || resendSuccess}
            className="mt-3 border-yellow-500/30 text-yellow-800 hover:bg-yellow-500/20 dark:text-yellow-200"
          >
            {isResending
              ? "Enviando..."
              : resendSuccess
                ? "E-mail reenviado!"
                : "Reenviar e-mail de verificação"}
          </Button>
        </div>
        {onDismiss && (
          <button
            onClick={onDismiss}
            className="ml-4 text-yellow-700 hover:text-yellow-800 dark:text-yellow-300 dark:hover:text-yellow-200"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}


