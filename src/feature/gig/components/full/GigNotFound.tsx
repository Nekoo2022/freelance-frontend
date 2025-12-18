import { Button } from "@/src/shared/ui/Button-2";

export function GigNotFound({ onBack }: { onBack: () => void }) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Кворк не найден</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-4">Кворк с таким ID не существует</p>
        <Button onClick={onBack}>Вернуться назад</Button>
      </div>
    </div>
  );
}
