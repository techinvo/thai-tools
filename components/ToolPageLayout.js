import ToolHeader from './ToolHeader'
import AdPlaceholder from './AdPlaceholder'
import FAQSection from './FAQSection'
import RelatedTools from './RelatedTools'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://dev-tools-hub.website'

export default function ToolPageLayout({ tool, children, faqs, seoContent }) {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }

  const appSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: tool.name,
    description: tool.metaDescription,
    url: `${siteUrl}/${tool.slug}`,
    applicationCategory: 'DeveloperApplication',
    operatingSystem: 'Web',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    featureList: tool.tags?.join(', '),
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <ToolHeader
        title={tool.name}
        description={tool.subtitle}
        badge={tool.badge}
      />

      <div className="tool-card p-5 sm:p-6 mb-8">
        {children}
      </div>

      {/* Ad slot: below tool */}
      {/* Future: replace with <AdSense slot="below-tool" /> */}
      <AdPlaceholder position="below-tool" className="mb-8" />

      {seoContent && (
        <div className="space-y-10 mb-10">
          {seoContent}
        </div>
      )}

      <div className="mb-10">
        <FAQSection faqs={faqs} />
      </div>

      {/* Ad slot: near FAQ */}
      <AdPlaceholder position="below-faq" className="mb-10" />

      <RelatedTools currentSlug={tool.slug} />
    </div>
  )
}
