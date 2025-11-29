"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { usePasswordReset } from "../hooks/use-password-reset";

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

type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;

export function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { resetPassword, state, clearError } = usePasswordReset();
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
  });

  useEffect(() => {
    const code = searchParams.get("code");
    if (code) {
      setValue("code", code);
    }
  }, [searchParams, setValue]);

  useEffect(() => {
    if (state.success) {
      setTimeout(() => {
        router.push("/sign-in");
      }, 2000);
    }
  }, [state.success, router]);

  const onSubmit = async (data: ResetPasswordFormData) => {
    clearError();
    await resetPassword(data.code, data.password);
  };

  if (state.success) {
    return (
      <div className="w-full space-y-4">
        <div className="rounded-md bg-green-500/10 border border-green-500/20 p-4 text-green-700 dark:text-green-300 text-sm">
          {state.message}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full space-y-4">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="code">Código de verificação</Label>
          <Input
            id="code"
            type="text"
            placeholder="Digite o código recebido por e-mail"
            {...register("code")}
            aria-invalid={errors.code ? "true" : "false"}
            className={errors.code ? "border-destructive" : ""}
            disabled={state.isLoading}
          />
          {errors.code && (
            <p className="text-sm text-destructive">{errors.code.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="password">Nova senha</Label>
          <Input
            id="password"
            type="password"
            placeholder="Mínimo 8 caracteres"
            {...register("password")}
            aria-invalid={errors.password ? "true" : "false"}
            className={errors.password ? "border-destructive" : ""}
            disabled={state.isLoading}
          />
          {errors.password && (
            <p className="text-sm text-destructive">{errors.password.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="confirmPassword">Confirmar nova senha</Label>
          <Input
            id="confirmPassword"
            type="password"
            placeholder="Digite a senha novamente"
            {...register("confirmPassword")}
            aria-invalid={errors.confirmPassword ? "true" : "false"}
            className={errors.confirmPassword ? "border-destructive" : ""}
            disabled={state.isLoading}
          />
          {errors.confirmPassword && (
            <p className="text-sm text-destructive">
              {errors.confirmPassword.message}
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
          className="w-full bg-[#00C8DC] hover:bg-[#00aec0] text-[#25313F] font-medium h-10"
        >
          {state.isLoading ? "Redefinindo..." : "Redefinir senha"}
        </Button>
      </form>
    </div>
  );
}

