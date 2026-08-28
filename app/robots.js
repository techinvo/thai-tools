export default function robots() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://dev-tools-hub.website/th'
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}
