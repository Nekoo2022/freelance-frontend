import { Skeleton } from "../../../../shared/ui/Skeleton";

export function GigCardSkeleton() {
  return (
    <div className="group relative overflow-hidden rounded-xl bg-white shadow-sm transition-all dark:bg-gray-800">
      {/* Изображение скелетон */}
      <Skeleton className="h-48 w-full" />

      {/* Контент карточки */}
      <div className="p-5">
        {/* Заголовок */}
        <Skeleton className="mb-2 h-6 w-3/4" />
        <Skeleton className="mb-2 h-5 w-1/2" />

        {/* Описание */}
        <Skeleton className="mb-2 h-4 w-full" />
        <Skeleton className="mb-4 h-4 w-5/6" />

        {/* Цена и время */}
        <div className="mb-4 flex items-center justify-between border-t border-gray-100 pt-4 dark:border-gray-700">
          <Skeleton className="h-6 w-24" />
          <Skeleton className="h-4 w-16" />
        </div>

        {/* Кнопки */}
        <div className="flex gap-2">
          <Skeleton className="h-9 flex-1 rounded-lg" />
          <Skeleton className="h-9 flex-1 rounded-lg" />
        </div>
      </div>
    </div>
  );
}
