"use client";

import { useCreateGigMutation } from "@/src/graphql/generated/output";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { cn } from "@/src/shared/lib/utils";
import { MapDays } from "@/src/utils/days";
import { useMemo } from "react";
import { createGigSchema, CreateGigSchemaType } from "@/src/schema/gig-create.schema";
import { FormLabel, Form, FormControl, FormField, FormItem } from "@/src/shared/ui/Form";
import { Input } from "@/src/shared/ui/Input";
import { Textarea } from "@/src/shared/ui/Textarea";
import {
  SelectValue,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
} from "@/src/shared/ui/Select";
import { Button } from "@/src/shared/ui/Button-2";

export function GigCreate() {
  const [createGig, { loading: createGigLoading }] = useCreateGigMutation({
    onCompleted() {
      toast.success("Кворк успешно создан");
    },
    onError(error) {
      toast.error("Ошибка при создании кворка");
      console.log(error);
    },
  });

  const form = useForm<CreateGigSchemaType>({
    resolver: zodResolver(createGigSchema),
    defaultValues: {
      price: "0",
      title: "",
      deliveryTime: 1,
      description: "",
      categoryId: "",
      requirements: "",
    },
  });

  const isValid = form.formState.isValid;

  function onSubmit(data: CreateGigSchemaType) {
    createGig({ variables: { data: { ...data, categoryId: "cmj8oynzi00033su1io7vcwya" } } });
  }

  const daysArray = useMemo(() => {
    return MapDays();
  }, []);

  return (
    <div className="max-w-2xl w-full bg-gray mx-auto my-6 p-6 border rounded-xl">
      <h2 className="text-center text-xl mb-5">Создание кворка</h2>

      <Form {...form}>
        <form className="grid gap-y-6" onSubmit={form.handleSubmit(onSubmit)}>
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xl">Название Кворка</FormLabel>
                <FormControl>
                  <Input placeholder="Название" {...field} className="py-3 h-16! text-lg!" />
                </FormControl>
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xl">Описание</FormLabel>
                <FormControl>
                  <Textarea
                    className="resize-none min-h-40 text-lg!"
                    placeholder="Введите описание вашего кворка"
                    {...field}
                  />
                </FormControl>
                <p
                  className={cn(
                    "ml-auto",
                    (form.getValues("description").length < 100 || form.getValues("description").length > 1000) &&
                      "text-red-500"
                  )}
                >
                  {form.getValues("description").length} из 1000 символов (минимум 100)
                </p>
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="requirements"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xl">От покупателя нужно</FormLabel>
                <FormControl>
                  <Textarea
                    className="resize-none min-h-40 text-lg!"
                    placeholder="Какая информация от покупателя вам нужна"
                    {...field}
                  />
                </FormControl>
                <p
                  className={cn(
                    "ml-auto",
                    (form.getValues("description").length < 100 || form.getValues("description").length > 1000) &&
                      "text-red-500"
                  )}
                >
                  {form.getValues("requirements").length} из 1000 символов (минимум 100)
                </p>
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="price"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xl">Цена кворка</FormLabel>
                <FormControl>
                  <Input
                    type={"number"}
                    placeholder="Введите цену вашего кворка"
                    {...field}
                    className="py-3 h-16! text-lg!"
                  />
                </FormControl>
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="deliveryTime"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xl">Срок выполнения</FormLabel>
                <FormControl>
                  <Select value={field.value.toString()} onValueChange={(val) => field.onChange(Number(val))}>
                    <SelectTrigger className="w-45">
                      <SelectValue placeholder="Выберите срок" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup className="max-h-90 overflow-auto">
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

          <Button disabled={createGigLoading || !isValid}>Создать</Button>
        </form>
      </Form>
    </div>
  );
}
