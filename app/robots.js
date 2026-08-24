export default function robots() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://th.dev-tools-hub.website'
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}
