import { GigType } from "../../../types/gig.types";

interface GigHeroProps {
  gig: GigType;
}

export function GigHero({ gig }: GigHeroProps) {
  return (
    <>
      {gig.imageUrl ? (
        <div className="relative w-full h-96 rounded-2xl overflow-hidden shadow-2xl">
          <img src={gig.imageUrl} alt={gig.title} className="w-full h-full object-cover" />
          {gig.isFeatured && (
            <div className="absolute top-4 left-4 bg-linear-to-br from-yellow-400 to-orange-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
              ⭐ Рекомендуем
            </div>
          )}
          {gig.status === "PUBLISHED" && (
            <div className="absolute top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
              Активен
            </div>
          )}
        </div>
      ) : (
        <div className="relative w-full h-96 rounded-2xl overflow-hidden shadow-2xl bg-linear-to-br from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 flex items-center justify-center">
          <svg
            className="h-24 w-24 text-gray-400 dark:text-gray-600"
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
    </>
  );
}
