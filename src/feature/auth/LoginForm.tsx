"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { loginSchema, LoginSchemaType } from "@/src/schema/login.schema";
import { useLoginMutation } from "@/src/graphql/generated/output";
import { saveTokens } from "@/src/shared/libs/auth";
import { CardTitle, Card, CardContent, CardHeader } from "@/src/shared/ui/Card";
import { FormLabel, Form, FormControl, FormDescription, FormField, FormItem } from "@/src/shared/ui/Form";
import { Input } from "@/src/shared/ui/Input";
import { Button } from "@/src/shared/ui/Button-2";

interface LoginFormProps {
  onClose: () => void;
}

export function LoginForm({ onClose }: LoginFormProps) {
  const [login] = useLoginMutation({
    onCompleted(data) {
      // Сохраняем токены в localStorage
      if (data.Login.accessToken && data.Login.refreshToken) {
        saveTokens(data.Login.accessToken, data.Login.refreshToken);

        // Принудительно обновляем состояние авторизации
        // Используем кастомное событие для обновления useAuth в том же окне
        window.dispatchEvent(
          new StorageEvent("storage", {
            key: "accessToken",
            newValue: data.Login.accessToken,
            storageArea: localStorage,
          })
        );

        // Также можно просто обновить страницу программно через небольшой таймаут
        // Но лучше использовать событие, чтобы избежать перезагрузки

        onClose();
        toast.success("Вы успешно вошли в аккаунт");
      }
    },
    onError(error) {
      toast.error("Ошибка при входе в аккаунт");
      console.log(error);
    },
  });

  const form = useForm<LoginSchemaType>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  function onSubmit(data: LoginSchemaType, e?: React.BaseSyntheticEvent) {
    e?.preventDefault();
    login({ variables: { data } });
  }

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle className="text-center text-xl">Вход в аккаунт</CardTitle>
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
              name="password"
              render={({ field }) => (
                <FormItem>
                  <div className="flex">
                    <FormLabel>Пароль</FormLabel>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        // TODO: Добавить функционал восстановления пароля
                      }}
                      className="text-sm ml-auto text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                    >
                      Забыли пароль?
                    </button>
                  </div>
                  <FormControl>
                    <Input placeholder="********" {...field} type="password" />
                  </FormControl>
                  <FormDescription>Введите ваш пароль</FormDescription>
                </FormItem>
              )}
            />
            <Button type="submit">Войти</Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
