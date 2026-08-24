'use client'

import { useMemo, useState } from 'react'
import ToolCard from './ToolCard'
import { tools } from '@/lib/tools'

export default function ToolSearch() {
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return tools
    return tools.filter((t) => {
      const haystack = [
        t.name,
        t.shortName,
        t.description,
        t.subtitle,
        ...(t.tags || []),
        ...(t.keywords || []),
      ]
        .join(' ')
        .toLowerCase()
      return haystack.includes(q)
    })
  }, [query])

  return (
    <>
      <div className="mb-6">
        <div className="relative">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ค้นหาเครื่องมือ — เช่น “พ.ศ.”, “บาท”, “ที่ดิน”..."
            aria-label="ค้นหาเครื่องมือ"
            className="input-base w-full pl-10 pr-4 py-3 text-sm"
          />
          <svg
            aria-hidden="true"
            className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 10.5a6.5 6.5 0 11-13 0 6.5 6.5 0 0113 0z" />
          </svg>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-12 text-sm text-gray-500 dark:text-gray-400">
          No tools match <span className="font-mono text-gray-700 dark:text-gray-300">&quot;{query}&quot;</span>.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      )}
    </>
  )
}
