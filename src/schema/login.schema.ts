import z from "zod";

export const loginSchema = z.object({
  email: z.string().min(5, "Email должен содержать минимум 5 символов").pipe(z.email()),
  password: z
    .string()
    .min(8, "Пароль должен содержать минимум 6 символов")
    .max(25, "Пароль может содержать максимум 25 символов"),
});

export type LoginSchemaType = z.infer<typeof loginSchema>;
