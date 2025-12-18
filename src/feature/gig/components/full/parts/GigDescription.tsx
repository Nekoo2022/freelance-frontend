export function GigDescription({ description }: { description: string }) {
  return (
    <div>
      <h3 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2 mb-4">
        <svg
          className="w-5 h-5 text-blue-600 dark:text-blue-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
        </svg>
        Описание
      </h3>
      <p className="text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap text-base">
        {description}
      </p>
    </div>
  );
}
