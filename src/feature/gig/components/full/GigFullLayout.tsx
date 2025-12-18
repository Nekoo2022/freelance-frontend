import { Button } from "@/src/shared/ui/Button-2";

interface GigFullLayoutProps {
  children: React.ReactNode;
  onBack: () => void;
}

export function GigFullLayout({ children, onBack }: GigFullLayoutProps) {
  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 via-white to-gray-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Кнопка назад */}
        <Button variant="outline" onClick={onBack} className="mb-6 flex items-center gap-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          <span>Назад</span>
        </Button>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Основной контент */}
          {children}
        </div>
      </div>
    </div>
  );
}
