import LandAreaTool from '@/components/landarea/LandAreaTool'
import ToolPageLayout from '@/components/ToolPageLayout'
import { buildMetadata } from '@/lib/seo'
import { getToolBySlug } from '@/lib/tools'

const tool = getToolBySlug('land-area')

export const metadata = buildMetadata({
  title: tool.metaTitle,
  description: tool.metaDescription,
  slug: tool.slug,
  keywords: tool.keywords,
})

const faqs = [
  {
    q: '1 ไร่ มีกี่ตารางเมตร?',
    a: '1 ไร่ = 1,600 ตารางเมตร (เท่ากับ 4 งาน หรือ 400 ตารางวา)',
  },
  {
    q: '1 ตารางวา มีกี่ตารางเมตร?',
    a: '1 ตารางวา = 4 ตารางเมตร ดังนั้นที่ดิน 50 ตารางวา = 200 ตารางเมตร',
  },
  {
    q: '1 งาน มีกี่ตารางวา?',
    a: '1 งาน = 100 ตารางวา = 400 ตารางเมตร และ 4 งาน = 1 ไร่',
  },
  {
    q: 'ที่ดิน 100 ตารางวา เท่ากับกี่ไร่?',
    a: '100 ตารางวา = 1 งาน = 0.25 ไร่ (400 ตารางเมตร)',
  },
  {
    q: 'ไร่ไทยต่างจากเอเคอร์และเฮกตาร์อย่างไร?',
    a: '1 เอเคอร์ ≈ 2.53 ไร่ (4,046.86 ตร.ม.) และ 1 เฮกตาร์ = 6.25 ไร่ (10,000 ตร.ม.) เครื่องมือนี้แปลงให้ครบทุกหน่วยอัตโนมัติ',
  },
]

const seoContent = (
  <>
    <section>
      <h2 className="section-title">หน่วยวัดที่ดินไทย</h2>
      <p className="prose-content">
        ประเทศไทยใช้หน่วย ไร่ งาน และตารางวา ในโฉนดที่ดินและการซื้อขายอสังหาริมทรัพย์
        โดยความสัมพันธ์คือ 1 ไร่ = 4 งาน = 400 ตารางวา = 1,600 ตารางเมตร
        การแปลงเป็นตารางเมตรช่วยให้เปรียบเทียบราคากับประกาศขายที่ระบุเป็นหน่วยสากลได้ง่ายขึ้น
      </p>
    </section>
    <section>
      <h2 className="section-title">ตารางแปลงหน่วยที่ใช้บ่อย</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {[
          ['1 ตร.วา', '4 ตร.ม.'],
          ['25 ตร.วา', '100 ตร.ม.'],
          ['50 ตร.วา', '200 ตร.ม.'],
          ['1 งาน', '400 ตร.ม.'],
          ['2 งาน', '800 ตร.ม.'],
          ['1 ไร่', '1,600 ตร.ม.'],
          ['5 ไร่', '8,000 ตร.ม.'],
          ['10 ไร่', '16,000 ตร.ม.'],
        ].map(([from, to]) => (
          <div key={from} className="tool-card p-3 text-center">
            <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">{from}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">= {to}</p>
          </div>
        ))}
      </div>
    </section>
  </>
)

export default function LandAreaPage() {
  return (
    <ToolPageLayout tool={tool} faqs={faqs} seoContent={seoContent}>
      <LandAreaTool />
    </ToolPageLayout>
  )
}
