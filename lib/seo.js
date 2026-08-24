const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://th.dev-tools-hub.website'

export function buildMetadata({ title, description, slug, keywords }) {
  const url = slug ? `${siteUrl}/${slug}` : siteUrl
  return {
    title,
    description,
    keywords: keywords?.join(', '),
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: 'website',
      siteName: 'ToolThai',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  }
}
