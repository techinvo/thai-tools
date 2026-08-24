'use client'

import { useEffect, useRef } from 'react'

const adsenseClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT

const slotMap = {
  'below-tool': process.env.NEXT_PUBLIC_ADSENSE_SLOT_BELOW_TOOL,
  'below-faq': process.env.NEXT_PUBLIC_ADSENSE_SLOT_BELOW_FAQ,
  'sidebar': process.env.NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR,
  'generic': process.env.NEXT_PUBLIC_ADSENSE_SLOT_GENERIC,
}

export default function AdPlaceholder({ position = 'generic', className = '' }) {
  const adRef = useRef(null)
  const slot = slotMap[position] || slotMap.generic

  useEffect(() => {
    if (!adsenseClient || !slot || !adRef.current) return
    try {
      ;(window.adsbygoogle = window.adsbygoogle || []).push({})
    } catch (e) {
      // adsbygoogle not ready yet — ignore
    }
  }, [slot])

  if (adsenseClient && slot) {
    return (
      <div className={`w-full ${className}`}>
        <ins
          ref={adRef}
          className="adsbygoogle"
          style={{ display: 'block' }}
          data-ad-client={adsenseClient}
          data-ad-slot={slot}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </div>
    )
  }

  if (process.env.NODE_ENV === 'production') {
    return null
  }

  const sizes = {
    'below-tool': 'h-24',
    'below-faq': 'h-20',
    'sidebar': 'h-64',
    'generic': 'h-20',
  }

  return (
    <div className={`w-full ${sizes[position] || 'h-20'} border border-dashed border-gray-200 dark:border-gray-800 rounded-lg flex items-center justify-center ${className}`}>
      <span className="text-xs text-gray-300 dark:text-gray-700 font-mono">
        ad · {position}
      </span>
    </div>
  )
}
