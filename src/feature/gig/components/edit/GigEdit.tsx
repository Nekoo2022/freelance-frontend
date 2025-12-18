"use client";

import { FindGigByIdQuery, useUpdateGigMutation } from "@/src/graphql/generated/output";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { cn } from "@/src/shared/lib/utils";
import { MapDays } from "@/src/utils/days";
import { useMemo } from "react";
import { updateGigSchema, UpdateGigSchemaType } from "@/src/schema/gig-update.schema";
import { useRouter } from "next/navigation";
import {
  SelectValue,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
} from "@/src/shared/ui/Select";
import { CardTitle, Card, CardContent, CardDescription, CardHeader } from "@/src/shared/ui/Card";
import { FormLabel, Form, FormControl, FormField, FormItem } from "@/src/shared/ui/Form";
import { Button } from "@/src/shared/ui/Button-2";
import { Input } from "@/src/shared/ui/Input";
import { Textarea } from "@/src/shared/ui/Textarea";
import { GigType } from "../../types/gig.types";

type GigEditProps = {
  gig: GigType;
};

export function GigEdit({ gig }: GigEditProps) {
  const router = useRouter();
  const [updateGig, { loading: updateGigLoading }] = useUpdateGigMutation({
    onCompleted() {
      toast.success("Кворк успешно обновлен");
      router.back();
    },
    onError(error) {
      const errorMessage = error.graphQLErrors?.[0]?.message || error.message || "Ошибка при обновлении кворка";
      toast.error(errorMessage);
      console.log(error);
    },
  });

  const form = useForm<UpdateGigSchemaType>({
    resolver: zodResolver(updateGigSchema),
    defaultValues: {
      price: gig.price.toString(),
      title: gig.title,
      deliveryTime: gig.deliveryTime,
      description: gig.description,
      requirements: gig.requirements,
    },
  });

  const isValid = form.formState.isValid;
  const description = form.watch("description") ?? "";
  const requirements = form.watch("requirements") ?? "";

  const daysArray = useMemo(() => {
    return MapDays();
  }, []);

  function onSubmit(data: UpdateGigSchemaType) {
    updateGig({ variables: { data: { ...data, gigId: gig?.id } } });
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 via-white to-gray-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Заголовок страницы */}
        <div className="mb-8">
          <Button
            variant={"outline"}
            onClick={() => router.back()}
            className="mb-4 flex items-center gap-2 text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span className="text-sm font-medium">Назад</span>
          </Button>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Редактирование кворка</h1>
          <p className="text-gray-600 dark:text-gray-400">Обновите информацию о вашем кворке</p>
        </div>

        <Form {...form}>
          <form className="space-y-6" onSubmit={form.handleSubmit(onSubmit)}>
            {/* Основная информация */}
            <Card className="border-2 shadow-lg">
              <CardHeader className="border-b bg-linear-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                  <svg
                    className="w-6 h-6 text-blue-600 dark:text-blue-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  Основная информация
                </CardTitle>
                <CardDescription>Заполните основную информацию о вашем кворке</CardDescription>
              </CardHeader>
              <CardContent className="pt-6 space-y-6">
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-base font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                        <svg
                          className="w-5 h-5 text-gray-500"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
                          />
                        </svg>
                        Название кворка
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Например: Разработка веб-сайта на React"
                          {...field}
                          className="h-12 text-base! border-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-base font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                        <svg
                          className="w-5 h-5 text-gray-500"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M4 6h16M4 12h16M4 18h7"
                          />
                        </svg>
                        Описание
                      </FormLabel>
                      <FormControl>
                        <Textarea
                          className="resize-none min-h-40 text-base! border-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                          placeholder="Опишите ваш кворк подробно. Расскажите о том, что вы предлагаете, какие преимущества, и почему стоит выбрать именно вас..."
                          {...field}
                        />
                      </FormControl>
                      <div className="flex justify-end">
                        <p
                          className={cn(
                            "text-sm font-medium transition-colors",
                            description.length < 100 || description.length > 1000
                              ? "text-red-500"
                              : description.length > 800
                              ? "text-orange-500"
                              : "text-gray-500 dark:text-gray-400"
                          )}
                        >
                          {description.length} / 1000 символов
                          {description.length < 100 && ` (минимум 100)`}
                        </p>
                      </div>
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            {/* Требования от покупателя */}
            <Card className="border-2 shadow-lg">
              <CardHeader className="border-b bg-linear-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
                <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                  <svg
                    className="w-6 h-6 text-purple-600 dark:text-purple-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  Требования от покупателя
                </CardTitle>
                <CardDescription>
                  Укажите, какая информация нужна от покупателя для выполнения работы
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <FormField
                  control={form.control}
                  name="requirements"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-base font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                        <svg
                          className="w-5 h-5 text-gray-500"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                          />
                        </svg>
                        От покупателя нужно
                      </FormLabel>
                      <FormControl>
                        <Textarea
                          className="resize-none min-h-40 text-base! border-2 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
                          placeholder="Например: Тематика проекта, цветовая схема, примеры работ, техническое задание и т.д."
                          {...field}
                        />
                      </FormControl>
                      <div className="flex justify-end">
                        <p
                          className={cn(
                            "text-sm font-medium transition-colors",
                            requirements.length < 100 || requirements.length > 1000
                              ? "text-red-500"
                              : requirements.length > 800
                              ? "text-orange-500"
                              : "text-gray-500 dark:text-gray-400"
                          )}
                        >
                          {requirements.length} / 1000 символов
                          {requirements.length < 100 && ` (минимум 100)`}
                        </p>
                      </div>
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            {/* Цена и срок */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="border-2 shadow-lg">
                <CardHeader className="border-b bg-linear-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20">
                  <CardTitle className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                    <svg
                      className="w-5 h-5 text-green-600 dark:text-green-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    Цена
                  </CardTitle>
                  <CardDescription>Укажите стоимость вашего кворка</CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
                  <FormField
                    control={form.control}
                    name="price"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="sr-only">Цена кворка</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-lg font-semibold">
                              ₽
                            </span>
                            <Input
                              type="number"
                              placeholder="0"
                              {...field}
                              className="h-14 pl-10 pr-4 text-xl font-semibold border-2 focus:border-green-500 focus:ring-2 focus:ring-green-500/20"
                            />
                          </div>
                        </FormControl>
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>

              <Card className="border-2 shadow-lg">
                <CardHeader className="border-b bg-linear-to-br from-orange-50 to-amber-50 dark:from-orange-900/20 dark:to-amber-900/20">
                  <CardTitle className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                    <svg
                      className="w-5 h-5 text-orange-600 dark:text-orange-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    Срок выполнения
                  </CardTitle>
                  <CardDescription>Выберите время выполнения работы</CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
                  <FormField
                    control={form.control}
                    name="deliveryTime"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="sr-only">Срок выполнения</FormLabel>
                        <FormControl>
                          <Select
                            value={(field.value ?? 1).toString()}
                            onValueChange={(val) => field.onChange(Number(val))}
                          >
                            <SelectTrigger className="h-14 text-base border-2 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20">
                              <SelectValue placeholder="Выберите срок" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectGroup className="max-h-96 overflow-auto">
                                {daysArray.map(({ i, daysName }) => (
                                  <SelectItem key={i} value={i.toString()}>
                                    {`${i} ${daysName}`}
                                  </SelectItem>
                                ))}
                              </SelectGroup>
                            </SelectContent>
                          </Select>
                        </FormControl>
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>
            </div>

            {/* Кнопки действий */}
            <div className="flex flex-col sm:flex-row gap-4 justify-end pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => router.back()}
                className="h-12 px-6 text-base font-semibold border-2"
              >
                Отмена
              </Button>
              <Button
                type="submit"
                disabled={updateGigLoading || !isValid}
                className="h-12 px-8 text-base font-semibold bg-linear-to-br from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {updateGigLoading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    Сохранение...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Сохранить изменения
                  </span>
                )}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
}
