import Link from 'next/link'
import { notFound } from 'next/navigation'
import { buildMetadata } from '@/lib/seo'
import { zodiacFromBe, allErasFromAd } from '@/lib/thaiyear'

// หน้าแปลงปีรายปี เช่น /year-converter/2540 (พ.ศ.) → ค.ศ. 1997
const MIN_BE = 2400
const MAX_BE = 2620

export function generateStaticParams() {
  const years = []
  for (let be = MIN_BE; be <= MAX_BE; be++) {
    years.push({ year: String(be) })
  }
  return years
}

export const dynamicParams = false

export function generateMetadata({ params }) {
  const be = parseInt(params.year, 10)
  const ad = be - 543
  return buildMetadata({
    title: `พ.ศ. ${be} ตรงกับ ค.ศ. อะไร? — ค.ศ. ${ad} | แปลงปีออนไลน์`,
    description: `ปี พ.ศ. ${be} ตรงกับ ค.ศ. ${ad} (คริสต์ศักราช) พร้อมปีนักษัตร ร.ศ. จ.ศ. ม.ศ. และตารางเทียบปีใกล้เคียง แปลงปีศักราชออนไลน์ฟรี`,
    slug: `year-converter/${be}`,
    keywords: [`พ.ศ. ${be} ตรงกับ ค.ศ. อะไร`, `พ.ศ. ${be} คือ ค.ศ. อะไร`, `${be} เป็น ค.ศ.`, `แปลง พ.ศ. ${be}`],
  })
}

export default function YearPage({ params }) {
  const be = parseInt(params.year, 10)
  if (isNaN(be) || be < MIN_BE || be > MAX_BE) notFound()

  const ad = be - 543
  const eras = allErasFromAd(ad)
  const zodiac = zodiacFromBe(be)

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: `พ.ศ. ${be} ตรงกับ ค.ศ. อะไร?`,
        acceptedAnswer: { '@type': 'Answer', text: `พ.ศ. ${be} ตรงกับ ค.ศ. ${ad} (นำ ${be} ลบด้วย 543)` },
      },
      {
        '@type': 'Question',
        name: `ค.ศ. ${ad} ตรงกับ พ.ศ. อะไร?`,
        acceptedAnswer: { '@type': 'Answer', text: `ค.ศ. ${ad} ตรงกับ พ.ศ. ${be} (นำ ${ad} บวกด้วย 543)` },
      },
    ],
  }

  // ตารางปีใกล้เคียง ±5 ปี
  const nearby = []
  for (let y = be - 5; y <= be + 5; y++) {
    if (y >= MIN_BE && y <= MAX_BE) nearby.push(y)
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <nav className="text-sm text-gray-500 dark:text-gray-400 mb-6">
        <Link href="/" className="hover:text-blue-600">หน้าแรก</Link>
        {' › '}
        <Link href="/year-converter" className="hover:text-blue-600">แปลง พ.ศ. เป็น ค.ศ.</Link>
        {' › '}
        <span>พ.ศ. {be}</span>
      </nav>

      <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-6">
        พ.ศ. {be} ตรงกับ ค.ศ. อะไร?
      </h1>

      <div className="tool-card p-6 bg-blue-50 dark:bg-blue-950/40 border-blue-200 dark:border-blue-800 mb-6">
        <p className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-gray-100">
          พ.ศ. {be} = ค.ศ. {ad}
        </p>
        <p className="text-gray-600 dark:text-gray-300 mt-2">
          วิธีคิด: {be} − 543 = {ad} {zodiac && <>· ปีนักษัตร: <strong>{zodiac}</strong></>}
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-8">
        {[
          ['ร.ศ.', eras.rs, 'รัตนโกสินทร์ศก'],
          ['จ.ศ.', eras.cs, 'จุลศักราช'],
          ['ม.ศ.', eras.ms, 'มหาศักราช'],
          ['ฮ.ศ. (ประมาณ)', eras.heApprox, 'ฮิจเราะห์ศักราช'],
        ].map(([label, val, full]) => (
          <div key={label} className="tool-card p-3 text-center" title={full}>
            <p className="text-xs text-gray-500 dark:text-gray-400">{label}</p>
            <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">{val}</p>
          </div>
        ))}
      </div>

      <section className="mb-8">
        <h2 className="section-title">ตารางเทียบปีใกล้เคียง</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
          {nearby.map((y) => (
            <Link
              key={y}
              href={`/year-converter/${y}`}
              className={`tool-card p-3 text-center hover:border-blue-400 transition-colors ${y === be ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/40' : ''}`}
            >
              <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">พ.ศ. {y}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">= ค.ศ. {y - 543}</p>
            </Link>
          ))}
        </div>
      </section>

      <div className="tool-card p-5 text-center">
        <p className="text-gray-600 dark:text-gray-300 mb-3">ต้องการแปลงปีอื่น หรือแปลง ค.ศ. กลับเป็น พ.ศ.?</p>
        <Link href="/year-converter" className="btn-primary px-6 py-2.5 inline-block">
          เปิดเครื่องมือแปลงปี พ.ศ. ↔ ค.ศ.
        </Link>
      </div>
    </div>
  )
}
