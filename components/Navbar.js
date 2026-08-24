'use client'

import Link from 'next/link'
import { useState } from 'react'
import ThemeToggle from './ThemeToggle'
import { tools } from '@/lib/tools'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 dark:border-gray-800 bg-white/90 dark:bg-gray-950/90 backdrop-blur-md">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2 font-semibold text-gray-900 dark:text-gray-100 hover:opacity-80 transition-opacity flex-shrink-0">
            <span className="text-blue-600">🇹🇭</span>
            <span>ToolThai</span>
          </Link>

          {/* Desktop nav — show first 6 tools */}
          <div className="hidden lg:flex items-center gap-1">
            {tools.slice(0, 6).map((tool) => (
              <Link
                key={tool.slug}
                href={`/${tool.slug}`}
                className="btn-ghost text-sm px-3 py-1.5"
              >
                {tool.shortName}
              </Link>
            ))}
            <span className="text-gray-300 dark:text-gray-700 text-sm px-1">·</span>
            <Link href="/#tools" className="btn-ghost text-sm px-3 py-1.5 text-blue-600 dark:text-blue-400">
              เครื่องมือทั้งหมด
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />

          {/* Mobile menu button */}
          <button
            className="lg:hidden btn-ghost p-2"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-950 px-4 py-3">
          <div className="grid grid-cols-2 gap-1">
            {tools.map((tool) => (
              <Link
                key={tool.slug}
                href={`/${tool.slug}`}
                className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-900 text-sm text-gray-700 dark:text-gray-300 transition-colors"
                onClick={() => setOpen(false)}
              >
                <span className="text-base">{tool.icon}</span>
                <span>{tool.shortName}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
