import { cn } from "@/src/shared/lib/utils";
import { Button } from "../../../../shared/ui/Button-2";
import { Card, CardContent, CardHeader, CardTitle } from "../../../../shared/ui/Card";
import { useEffect, useState } from "react";
import { useFavorite } from "../../hooks/useFavorite";
import { GigDeleteDialog } from "./GigDeleteDialog";
import { GigType } from "../../types/gig.types";
import { useFindUserByGigIdQuery, usePublishGigMutation } from "@/src/graphql/generated/output";
import { toast } from "sonner";
import { GigFullRightSeller } from "./GigFullRightSeller";

interface GigFullRightProps {
  gig: GigType;
  formattedDate: string;
  isFavorite: boolean;
  userId?: string;
}

export function GigFullRight({ gig, formattedDate, isFavorite, userId }: GigFullRightProps) {
  const [isLocalFavorite, setIsLocalFavorite] = useState(isFavorite);
  const { loading, add, remove } = useFavorite(gig.id, userId);

  const { data } = useFindUserByGigIdQuery({ variables: { gigId: gig.id } });
  const user = data?.FindUserByGigId;

  console.log(user);

  const [publish] = usePublishGigMutation({
    onCompleted() {
      toast.success("Кворк успешно опубликован");
    },
    onError() {
      toast.error("Ошибка при обновлении аккаунта");
    },
  });

  useEffect(() => {
    setIsLocalFavorite(isFavorite);
  }, [isFavorite]);

  function onSubmitFavorite() {
    if (isLocalFavorite) {
      setIsLocalFavorite(false);
      remove();
    } else {
      setIsLocalFavorite(true);
      add();
    }
  }

  return (
    <div className="lg:col-span-1">
      <Card className="border-2 shadow-xl sticky top-8">
        <CardHeader className="border-b bg-linear-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20">
          <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <svg
              className="w-6 h-6 text-green-600 dark:text-green-400"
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
        </CardHeader>
        <CardContent className="pt-6 space-y-6">
          {/* Цена */}
          <div>
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              {gig.price.toLocaleString("ru-RU")} ₽
            </div>
            <p className="text-gray-600 dark:text-gray-400">Базовая стоимость кворка</p>
          </div>

          {/* Срок выполнения */}
          <div className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <svg className="w-6 h-6 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <div>
              <div className="font-semibold text-gray-900 dark:text-white">Срок выполнения</div>
              <div className="text-gray-600 dark:text-gray-400">{gig.deliveryTime} дней</div>
            </div>
          </div>

          {/* Информация о продавце */}
          {user && <GigFullRightSeller user={user} />}

          {/* Кнопка заказа */}
          <Button
            className="w-full h-14 text-lg font-semibold bg-linear-to-br from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white shadow-lg"
            onClick={() => {
              // TODO: Добавить логику заказа
              console.log("Order gig:", gig.id);
            }}
          >
            Заказать кворк
          </Button>

          {/* Дополнительные действия */}
          <div className="flex gap-2">
            <Button
              variant="outline"
              className={cn("flex-1 border-2", isLocalFavorite && "text-red-500 hover:bg-red-300")}
              onClick={onSubmitFavorite}
              disabled={loading}
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
              {isLocalFavorite ? "В избранном" : "В избранное"}
            </Button>
            <Button
              variant="outline"
              className="flex-1 border-2"
              onClick={() => {
                // TODO: Поделиться
                console.log("Share gig:", gig.id);
              }}
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
                />
              </svg>
              Поделиться
            </Button>
          </div>

          {/* Дополнительная информация */}
          <div className="pt-4 border-t border-gray-200 dark:border-gray-700 space-y-3">
            {gig.status === "DRAFT" && (
              <Button
                className="w-full mt-2 mb-4 bg-blue-600"
                onClick={() => publish({ variables: { gigId: gig.id } })}
              >
                Опубликовать
              </Button>
            )}
            <GigDeleteDialog gigId={gig.id} />
            {formattedDate && (
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">Создан</span>
                <span className="font-semibold text-gray-900 dark:text-white">{formattedDate}</span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
