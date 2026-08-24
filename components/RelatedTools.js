import Link from 'next/link'
import { tools } from '@/lib/tools'

export default function RelatedTools({ currentSlug }) {
  const related = tools.filter((t) => t.slug !== currentSlug).slice(0, 4)

  return (
    <section>
      <h2 className="section-title">เครื่องมืออื่นๆ ที่น่าสนใจ</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {related.map((tool) => (
          <Link key={tool.slug} href={`/${tool.slug}`} className="group">
            <div className="tool-card p-4 hover:border-blue-300 dark:hover:border-blue-700 hover:shadow-sm transition-all duration-200">
              <div className="flex items-center gap-3">
                <span className="text-lg">{tool.icon}</span>
                <div className="min-w-0">
                  <div className="text-sm font-medium text-gray-900 dark:text-gray-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors truncate">
                    {tool.name}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-500 mt-0.5 truncate">
                    {tool.tags?.join(' · ')}
                  </div>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
