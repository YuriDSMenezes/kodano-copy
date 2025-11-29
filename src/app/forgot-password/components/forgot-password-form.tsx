"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { usePasswordReset } from "@/app/reset-password/hooks/use-password-reset";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

const forgotPasswordSchema = z.object({
  email: z
    .string()
    .min(1, "E-mail é obrigatório")
    .email("Por favor, insira um e-mail válido"),
});

const resetPasswordSchema = z
  .object({
    code: z.string().min(1, "Código é obrigatório"),
    password: z.string().min(8, "Senha deve ter no mínimo 8 caracteres"),
    confirmPassword: z.string().min(1, "Confirmação de senha é obrigatória"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "As senhas não coincidem",
    path: ["confirmPassword"],
  });

type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;
type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;

export function ForgotPasswordForm() {
  const { requestPasswordReset, resetPassword, state, clearError } = usePasswordReset();
  
  const forgotPasswordForm = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const resetPasswordForm = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
  });

  const onSubmitEmail = async (data: ForgotPasswordFormData) => {
    clearError();
    await requestPasswordReset(data.email);
  };

  const onSubmitReset = async (data: ResetPasswordFormData) => {
    clearError();
    await resetPassword(data.code, data.password);
  };

  if (state.success && state.emailSent) {
    return (
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Redefinir senha</CardTitle>
        </CardHeader>
        <CardContent>
        <div className="rounded-md bg-green-500/10 border border-green-500/20 p-4 text-green-700 dark:text-green-300 text-sm">
          {state.message}
        </div>

        <form onSubmit={resetPasswordForm.handleSubmit(onSubmitReset)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="code">Código de verificação</Label>
            <Input
              id="code"
              type="text"
              placeholder="Digite o código recebido por e-mail"
              {...resetPasswordForm.register("code")}
              aria-invalid={resetPasswordForm.formState.errors.code ? "true" : "false"}
              className={resetPasswordForm.formState.errors.code ? "border-destructive" : ""}
              disabled={state.isLoading}
            />
            {resetPasswordForm.formState.errors.code && (
              <p className="text-sm text-destructive">
                {resetPasswordForm.formState.errors.code.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Nova senha</Label>
            <Input
              id="password"
              type="password"
              placeholder="Mínimo 8 caracteres"
              {...resetPasswordForm.register("password")}
              aria-invalid={resetPasswordForm.formState.errors.password ? "true" : "false"}
              className={resetPasswordForm.formState.errors.password ? "border-destructive" : ""}
              disabled={state.isLoading}
            />
            {resetPasswordForm.formState.errors.password && (
              <p className="text-sm text-destructive">
                {resetPasswordForm.formState.errors.password.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirmPassword">Confirmar nova senha</Label>
            <Input
              id="confirmPassword"
              type="password"
              placeholder="Digite a senha novamente"
              {...resetPasswordForm.register("confirmPassword")}
              aria-invalid={resetPasswordForm.formState.errors.confirmPassword ? "true" : "false"}
              className={resetPasswordForm.formState.errors.confirmPassword ? "border-destructive" : ""}
              disabled={state.isLoading}
            />
            {resetPasswordForm.formState.errors.confirmPassword && (
              <p className="text-sm text-destructive">
                {resetPasswordForm.formState.errors.confirmPassword.message}
              </p>
            )}
          </div>

          {state.error && (
            <div className="rounded-md bg-destructive/10 border border-destructive/20 p-3 text-destructive text-sm">
              {state.error.message}
            </div>
          )}

          <Button
            type="submit"
            disabled={state.isLoading}
            className="w-full cursor-pointer bg-[#00C8DC] hover:bg-[#00aec0] text-[#25313F] font-medium h-10"
          >
            {state.isLoading ? "Redefinindo..." : "Redefinir senha"}
          </Button>
        </form>

        <div className="text-center mt-4">
          <Link
            href="/sign-in"
            className="text-sm text-[#00C8DC] hover:text-[#00aec0] transition-colors"
          >
            Voltar para o login
          </Link>
        </div>
      </CardContent>
      </Card>
    );
  }

  if (state.success && !state.emailSent) {
    return (
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Redefinir senha</CardTitle>
        </CardHeader>
        <CardContent>
        <div className="rounded-md bg-green-500/10 border border-green-500/20 p-4 text-green-700 dark:text-green-300 text-sm">
          {state.message}
        </div>
        <Link href="/sign-in">
          <Button className="w-full bg-[#00C8DC] hover:bg-[#00aec0] text-[#25313F] font-medium">
            Ir para login
          </Button>
        </Link>
      </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Redefinir senha</CardTitle>
      </CardHeader>
      <CardContent>
      <form onSubmit={forgotPasswordForm.handleSubmit(onSubmitEmail)} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email">E-mail</Label>
          <Input
            id="email"
            type="email"
            placeholder="seu@email.com"
            {...forgotPasswordForm.register("email")}
            aria-invalid={forgotPasswordForm.formState.errors.email ? "true" : "false"}
            className={forgotPasswordForm.formState.errors.email ? "border-destructive" : ""}
            disabled={state.isLoading}
          />
          {forgotPasswordForm.formState.errors.email && (
            <p className="text-sm text-destructive">
              {forgotPasswordForm.formState.errors.email.message}
            </p>
          )}
        </div>

        {state.error && (
          <div className="rounded-md bg-destructive/10 border border-destructive/20 p-3 text-destructive text-sm">
            {state.error.message}
          </div>
        )}

        <Button
          type="submit"
          disabled={state.isLoading}
          className="w-full cursor-pointer bg-[#00C8DC] hover:bg-[#00aec0] text-[#25313F] font-medium h-10"
        >
          {state.isLoading ? "Enviando..." : "Enviar código de recuperação"}
        </Button>
      </form>

      <div className="text-center mt-4">
        <Link
          href="/sign-in"
          className="text-sm text-[#00C8DC] hover:text-[#00aec0] transition-colors"
        >
          Voltar para o login
        </Link>
      </div>
      </CardContent>
      </Card>
  );
}

