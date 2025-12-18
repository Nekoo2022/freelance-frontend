import { Button } from "../../../../shared/ui/Button-2";

export function GigListEmpty() {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <div className="mb-4 rounded-full bg-gray-100 p-6 dark:bg-gray-800">
        <svg className="h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
          />
        </svg>
      </div>
      <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">Нет кворков</h3>
      <p className="mb-6 text-sm text-gray-600 dark:text-gray-400">Создайте свой первый кворк</p>
      <Button
        onClick={() => {}}
        className="rounded-lg bg-linear-to-r from-blue-500 to-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:from-blue-600 hover:to-purple-700"
      >
        Создать кворк
      </Button>
    </div>
  );
}
