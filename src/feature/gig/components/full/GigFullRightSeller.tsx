import { Button } from "@/src/shared/ui/Button-2";
import { BasedUserType } from "../../types/gig.types";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface GigFullRightSellerProps {
  user: BasedUserType;
}

export function GigFullRightSeller({ user }: GigFullRightSellerProps) {
  const router = useRouter();

  console.log(user);

  return (
    <div className="p-4 bg-linear-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
      <div className="flex items-start gap-4">
        {/* Аватар */}
        <div className="relative shrink-0">
          {user.avatarUrl ? (
            <img
              src={user.avatarUrl}
              alt={user.name || user.username}
              className="w-16 h-16 rounded-full object-cover border-2 border-white dark:border-gray-700 shadow-md"
            />
          ) : (
            <div className="w-16 h-16 rounded-full bg-linear-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xl font-bold border-2 border-white dark:border-gray-700 shadow-md">
              {(user.name || user.username || "U").charAt(0).toUpperCase()}
            </div>
          )}
          {/* Индикатор онлайн */}
          {user.online && (
            <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 border-2 border-white dark:border-gray-700 rounded-full"></div>
          )}
        </div>

        {/* Информация */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-semibold text-gray-900 dark:text-white text-lg truncate">
              {user.username || user.name}
            </h3>
            {user.online ? (
              <span className="flex items-center gap-1 text-xs text-green-600 dark:text-green-400 font-medium">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                Онлайн
              </span>
            ) : (
              <span className="text-xs text-gray-500 dark:text-gray-400">Офлайн</span>
            )}
          </div>

          {/* Рейтинг и выполненные работы */}
          <div className="flex items-center gap-4 mb-2">
            <div className="flex items-center gap-1">
              <svg className="w-4 h-4 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="text-sm font-semibold text-gray-900 dark:text-white">{user.rating.toFixed(1)}</span>
            </div>
            <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span>{user.completedJobs} работ выполнено</span>
            </div>
          </div>

          {/* Локация */}
          {(user.city || user.country) && (
            <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <span className="truncate">
                {[user.city, user.country].filter(Boolean).join(", ") || "Не указано"}
              </span>
            </div>
          )}

          {/* Описание продавца (если есть) */}
          {user.description && (
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400 line-clamp-2">{user.description}</p>
          )}
        </div>
      </div>

      {/* Кнопка просмотра профиля */}
      <Button>
        <Link
          href={`/user/${user.username}`}
          className="mt-3 w-full text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
        >
          Посмотреть профиль →
        </Link>
      </Button>
    </div>
  );
}
