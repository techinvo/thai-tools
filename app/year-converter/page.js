import Link from 'next/link'
import YearConverterTool from '@/components/yearconv/YearConverterTool'
import ToolPageLayout from '@/components/ToolPageLayout'
import { buildMetadata } from '@/lib/seo'
import { getToolBySlug } from '@/lib/tools'

const tool = getToolBySlug('year-converter')

export const metadata = buildMetadata({
  title: tool.metaTitle,
  description: tool.metaDescription,
  slug: tool.slug,
  keywords: tool.keywords,
})

const faqs = [
  {
    q: 'แปลง พ.ศ. เป็น ค.ศ. ทำอย่างไร?',
    a: 'นำปี พ.ศ. ลบด้วย 543 เช่น พ.ศ. 2569 − 543 = ค.ศ. 2026 หรือกรอกปีในเครื่องมือด้านบนเพื่อแปลงอัตโนมัติทันที',
  },
  {
    q: 'แปลง ค.ศ. เป็น พ.ศ. ทำอย่างไร?',
    a: 'นำปี ค.ศ. บวกด้วย 543 เช่น ค.ศ. 2026 + 543 = พ.ศ. 2569',
  },
  {
    q: 'ทำไมไทยใช้ พ.ศ. ไม่ใช้ ค.ศ.?',
    a: 'ประเทศไทยใช้พุทธศักราช (พ.ศ.) เป็นศักราชทางราชการ โดยนับจากปีปรินิพพานของพระพุทธเจ้า ซึ่งเร็วกว่าคริสต์ศักราช 543 ปี เอกสารราชการไทยส่วนใหญ่จึงใช้ พ.ศ. ในขณะที่เอกสารสากลใช้ ค.ศ.',
  },
  {
    q: 'ร.ศ. จ.ศ. ม.ศ. คืออะไร?',
    a: 'เป็นศักราชแบบเก่าที่พบในเอกสารประวัติศาสตร์ไทย — รัตนโกสินทร์ศก (ร.ศ.) เริ่มนับจากปีสถาปนากรุงรัตนโกสินทร์ (ร.ศ. 1 = พ.ศ. 2325), จุลศักราช (จ.ศ. = พ.ศ. − 1181) และมหาศักราช (ม.ศ. = พ.ศ. − 621)',
  },
  {
    q: 'ปีนักษัตรคำนวณอย่างไร?',
    a: 'ปีนักษัตรหมุนเวียนทุก 12 ปี ได้แก่ ชวด ฉลู ขาล เถาะ มะโรง มะเส็ง มะเมีย มะแม วอก ระกา จอ กุน เครื่องมือนี้แสดงปีนักษัตรให้อัตโนมัติเมื่อกรอกปี',
  },
]

const seoContent = (
  <>
    <section>
      <h2 className="section-title">วิธีแปลง พ.ศ. เป็น ค.ศ.</h2>
      <p className="prose-content">
        พุทธศักราช (พ.ศ.) เร็วกว่าคริสต์ศักราช (ค.ศ.) อยู่ 543 ปี ดังนั้นการแปลงจึงใช้สูตรง่ายๆ:
        ค.ศ. = พ.ศ. − 543 และ พ.ศ. = ค.ศ. + 543 เช่น พ.ศ. 2569 ตรงกับ ค.ศ. 2026
        และ ค.ศ. 2000 ตรงกับ พ.ศ. 2543
      </p>
    </section>
    <section>
      <h2 className="section-title">ตัวอย่างปีที่ใช้บ่อย</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {[
          [2569, 2026], [2568, 2025], [2543, 2000], [2500, 1957],
          [2475, 1932], [2530, 1987], [2540, 1997], [2560, 2017],
        ].map(([be, ad]) => (
          <Link key={be} href={`/year-converter/${be}`} className="tool-card p-3 text-center hover:border-blue-400 transition-colors">
            <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">พ.ศ. {be}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">= ค.ศ. {ad}</p>
          </Link>
        ))}
      </div>
    </section>
  </>
)

export default function YearConverterPage() {
  return (
    <ToolPageLayout tool={tool} faqs={faqs} seoContent={seoContent}>
      <YearConverterTool />
    </ToolPageLayout>
  )
}
