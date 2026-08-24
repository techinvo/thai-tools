import Link from 'next/link'

export default function ToolCard({ tool }) {
  return (
    <Link href={`/${tool.slug}`} className="group block">
      <div className="tool-card p-5 hover:border-blue-300 dark:hover:border-blue-700 hover:shadow-md transition-all duration-200 h-full">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-950 flex items-center justify-center text-xl">
            {tool.icon}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors text-sm">
              {tool.name}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 leading-relaxed">
              {tool.description}
            </p>
            <div className="flex items-center gap-2 mt-3">
              {tool.tags?.map((tag) => (
                <span key={tag} className="text-xs px-2 py-0.5 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-md">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}
