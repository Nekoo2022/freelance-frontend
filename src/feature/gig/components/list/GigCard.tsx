"use client";

import { FindMyGigsQuery } from "@/src/graphql/generated/output";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "../../../../shared/ui/Button-2";
import Link from "next/link";

type Gig = FindMyGigsQuery["FindMyGig"][0];

export function GigCard({ imageUrl, title, deliveryTime, description, price, id }: Gig) {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div className="group relative overflow-hidden rounded-xl bg-white shadow-sm transition-all hover:shadow-xl dark:bg-gray-800">
      {/* Изображение */}
      {imageUrl ? (
        <div className="relative h-48 w-full overflow-hidden bg-gray-200 dark:bg-gray-700">
          <img
            src={imageUrl}
            alt={title}
            className="h-full w-full object-cover transition-transform group-hover:scale-105"
          />
          {/* Статус badge */}
          {status === "PUBLISHED" && (
            <div className="absolute top-3 right-3 rounded-full bg-green-500 px-3 py-1 text-xs font-semibold text-white">
              Активен
            </div>
          )}
          {status === "DRAFT" && (
            <div className="absolute top-3 right-3 rounded-full bg-gray-500 px-3 py-1 text-xs font-semibold text-white">
              Черновик
            </div>
          )}
        </div>
      ) : (
        <div className="relative h-48 w-full bg-linear-to-br from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 flex items-center justify-center">
          <svg
            className="h-16 w-16 text-gray-400 dark:text-gray-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
        </div>
      )}

      {/* Контент карточки */}
      <div className="p-5">
        <h3 className="mb-2 text-lg font-semibold text-gray-900 line-clamp-2 dark:text-white">{title}</h3>
        <p className="mb-4 text-sm text-gray-600 line-clamp-2 dark:text-gray-400">{description}</p>

        {/* Информация о цене и времени */}
        <div className="mb-4 flex items-center justify-between border-t border-gray-100 pt-4 dark:border-gray-700">
          <div className="flex items-center gap-2">
            <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span className="text-lg font-bold text-gray-900 dark:text-white">
              {price.toLocaleString("ru-RU")} ₽
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span>{deliveryTime} дн.</span>
          </div>
        </div>

        {/* Кнопки действий */}
        <div className="flex gap-2">
          <Link
            href={`${pathname}/${id}/edit`}
            className="flex-1 text-center rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
          >
            Редактировать
          </Link>
          <Link
            href={`${pathname}/${id}/full`}
            className="flex-1 text-center rounded-lg bg-blue-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-600"
          >
            Просмотреть
          </Link>
        </div>
      </div>
    </div>
  );
}
