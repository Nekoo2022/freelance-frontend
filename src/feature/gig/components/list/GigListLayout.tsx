import Link from "next/link";
import { usePathname } from "next/navigation";

interface GigListLayoutProps {
  children: React.ReactNode;
}

export function GigListLayout({ children }: GigListLayoutProps) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Заголовок и кнопка создания */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Мои кворки</h1>
          <Link
            href={`${pathname}/create`}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-linear-to-r from-blue-500 to-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:from-blue-600 hover:to-purple-700 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Создать кворк
          </Link>
        </div>

        {children}
      </div>
    </div>
  );
}
