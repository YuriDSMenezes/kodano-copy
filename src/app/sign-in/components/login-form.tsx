"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuthContext } from "@/providers/auth-context";
import { EmailVerificationBanner } from "./email-verification-banner";

const loginSchema = z.object({
  identifier: z
    .string()
    .min(1, "E-mail ou usuário é obrigatório")
    .refine(
      (val) => {
        if (val.includes("@")) {
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          return emailRegex.test(val);
        }
        return true;
      },
      { message: "Por favor, insira um e-mail válido" }
    ),
  password: z.string().min(1, "Senha é obrigatória"),
});

type LoginFormData = z.infer<typeof loginSchema>;

export function LoginForm() {
  const { signInUser, state, clearError } = useAuthContext();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async ({ identifier, password }: LoginFormData) => {
    clearError();
    await signInUser(identifier, password);
  };

  return (
    <Card className="w-full max-w-md">
      {state.needsEmailVerification && (
        <EmailVerificationBanner email={state.emailToVerify} />
      )}
      <CardHeader>
        <CardTitle>Login</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="identifier">E-mail ou usuário</Label>
            <Input
              id="identifier"
              type="text"
              placeholder="seu@email.com"
              {...register("identifier")}
              aria-invalid={errors.identifier ? "true" : "false"}
              className={errors.identifier ? "border-destructive" : ""}
              disabled={state.isLoading}
            />
            {errors.identifier && (
              <p className="text-sm text-destructive">{errors.identifier.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="password">Senha</Label>
              <Link
                href="/forgot-password"
                className="text-sm text-[#00C8DC] hover:text-[#00aec0] transition-colors"
              >
                Esqueci minha senha
              </Link>
            </div>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              {...register("password")}
              aria-invalid={errors.password ? "true" : "false"}
              className={errors.password ? "border-destructive" : ""}
              disabled={state.isLoading}
            />
            {errors.password && (
              <p className="text-sm text-destructive">{errors.password.message}</p>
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
            {state.isLoading ? "Entrando..." : "Entrar"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

