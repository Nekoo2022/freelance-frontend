export function GigRequirements({ requirements }: { requirements: string }) {
  return (
    <div className="pt-6 border-t border-gray-200 dark:border-gray-700">
      <h3 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2 mb-4">
        <svg
          className="w-5 h-5 text-purple-600 dark:text-purple-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        От покупателя нужно
      </h3>
      <p className="text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap text-base">
        {requirements}
      </p>
    </div>
  );
}
