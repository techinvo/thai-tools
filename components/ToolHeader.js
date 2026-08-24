export default function ToolHeader({ title, description, badge }) {
  return (
    <div className="mb-6">
      <div className="flex items-center gap-3 mb-2">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">{title}</h1>
        {badge && (
          <span className="text-xs px-2 py-0.5 bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-400 rounded-full font-medium border border-blue-200 dark:border-blue-800">
            {badge}
          </span>
        )}
      </div>
      {description && (
        <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed max-w-2xl">
          {description}
        </p>
      )}
    </div>
  )
}
