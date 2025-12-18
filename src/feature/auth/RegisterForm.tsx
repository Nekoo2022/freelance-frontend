"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { CardTitle, Card, CardContent, CardHeader } from "@/src/shared/ui/Card";
import { FormLabel, Form, FormControl, FormDescription, FormField, FormItem } from "@/src/shared/ui/Form";
import { registerSchema, RegisterSchemaType } from "@/src/schema/register.schema";
import { useRegisterMutation } from "@/src/graphql/generated/output";
import { saveTokens } from "@/src/shared/libs/auth";
import { Input } from "@/src/shared/ui/Input";
import { Button } from "@/src/shared/ui/Button-2";

interface RegisterFormProps {
  onClose: () => void;
}

export function RegisterForm({ onClose }: RegisterFormProps) {
  const [register] = useRegisterMutation({
    onCompleted(data) {
      if (data.Register.accessToken && data.Register.refreshToken) {
        saveTokens(data.Register.accessToken, data.Register.refreshToken);

        // Принудительно обновляем состояние авторизации
        // Используем кастомное событие для обновления useAuth в том же окне
        window.dispatchEvent(
          new StorageEvent("storage", {
            key: "accessToken",
            newValue: data.Register.accessToken,
            storageArea: localStorage,
          })
        );

        // Также можно просто обновить страницу программно через небольшой таймаут
        // Но лучше использовать событие, чтобы избежать перезагрузки

        onClose();
        toast.success("Вы успешно зарегестрировались");
      }
    },
    onError(error) {
      toast.error("Ошибка при регистрации");
      console.log(error);
    },
  });

  const form = useForm<RegisterSchemaType>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      email: "",
      name: "",
      username: "",
      password: "",
    },
  });

  function onSubmit(data: RegisterSchemaType) {
    if (data.password !== data.repeatPassword) {
      toast.error("Пароли должны совпадать");
    } else {
      register({
        variables: {
          data: { email: data.email, username: data.username, name: data.name, password: data.password },
        },
      });
    }
  }

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle className="text-center text-xl">Регистрация</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form className="grid gap-y-6" onSubmit={form.handleSubmit(onSubmit)}>
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input placeholder="nikitasapunov2@gmail.com" {...field} />
                  </FormControl>
                  <FormDescription>Введите вашу почту</FormDescription>
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Имя</FormLabel>
                  <FormControl>
                    <Input placeholder="Никита" {...field} />
                  </FormControl>
                  <FormDescription>Введите ваше имя</FormDescription>
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="username"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Username</FormLabel>
                  <FormControl>
                    <Input placeholder="nekoo" {...field} />
                  </FormControl>
                  <FormDescription>Введите ваш username</FormDescription>
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Пароль</FormLabel>
                  <FormControl>
                    <Input placeholder="********" {...field} type="password" />
                  </FormControl>
                  <FormDescription>Введите ваш пароль</FormDescription>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="repeatPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Пароль</FormLabel>
                  <FormControl>
                    <Input placeholder="********" {...field} type="password" />
                  </FormControl>
                  <FormDescription>Повторите пароль</FormDescription>
                </FormItem>
              )}
            />
            <Button>Зарегестрироваться</Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
