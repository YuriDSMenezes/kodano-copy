import { ResetPasswordForm } from "@/components/auth/reset-password-form";

export default function ResetPasswordPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F5F7F8] px-4 dark:bg-background">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-[#25313F] dark:text-foreground">
            Kodano
          </h1>
          <p className="mt-2 text-muted-foreground">Redefina sua senha</p>
        </div>
        <ResetPasswordForm />
      </div>
    </div>
  );
}


