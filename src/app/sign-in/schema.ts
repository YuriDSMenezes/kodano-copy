import { z } from "zod";

export const SignInSchema = z.object({
    identifier: z
      .string()
      .min(1, "E-mail ou usuário é obrigatório")
      .refine(
        (val: string) => {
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

export type SignInSchemaType = z.infer<typeof SignInSchema>;