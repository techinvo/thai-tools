import { tools } from '@/lib/tools'

export default function sitemap() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://dev-tools-hub.website/th'
  const lastModified = '2026-08-24'

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/about`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    ...tools.map((tool) => ({
      url: `${baseUrl}/${tool.slug}`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.9,
    })),
    // หน้าแปลงปีรายปี (programmatic): /year-converter/2400 ... /year-converter/2620
    ...Array.from({ length: 2620 - 2400 + 1 }, (_, i) => 2400 + i).map((be) => ({
      url: `${baseUrl}/year-converter/${be}`,
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.6,
    })),
  ]
}
