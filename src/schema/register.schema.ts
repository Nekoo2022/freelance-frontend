import z from "zod";

export const registerSchema = z.object({
  email: z.string().min(5, "Email должен содержать минимум 5 символов").pipe(z.email()),
  name: z.string().min(1),
  username: z.string().min(3),
  password: z
    .string()
    .min(8, "Пароль должен содержать минимум 6 символов")
    .max(25, "Пароль может содержать максимум 25 символов"),
  repeatPassword: z
    .string()
    .min(8, "Пароль должен содержать минимум 6 символов")
    .max(25, "Пароль может содержать максимум 25 символов"),
});

export type RegisterSchemaType = z.infer<typeof registerSchema>;
