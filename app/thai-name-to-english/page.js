import NameRomanTool from '@/components/nameroman/NameRomanTool'
import ToolPageLayout from '@/components/ToolPageLayout'
import { buildMetadata } from '@/lib/seo'
import { getToolBySlug } from '@/lib/tools'

const tool = getToolBySlug('thai-name-to-english')

export const metadata = buildMetadata({
  title: tool.metaTitle,
  description: tool.metaDescription,
  slug: tool.slug,
  keywords: tool.keywords,
})

const faqs = [
  {
    q: 'เครื่องมือนี้สะกดชื่อตามหลักอะไร?',
    a: 'ถอดเสียงตามแนวหลักเกณฑ์การถอดอักษรไทยเป็นอักษรโรมันแบบถ่ายเสียง (RTGS) ของราชบัณฑิตยสภา ซึ่งเป็นหลักเดียวกับที่หน่วยงานราชการไทยใช้อ้างอิง เช่น การสะกดชื่อในหนังสือเดินทาง',
  },
  {
    q: 'ใช้สะกดชื่อทำพาสปอร์ตได้ไหม?',
    a: 'ใช้เป็นแนวทางได้ แต่ควรตรวจสอบก่อนใช้จริง เพราะบางชื่อมีการออกเสียงหรือสะกดเฉพาะตัว และหากเคยมีเอกสารที่สะกดชื่อไว้แล้ว (เช่น พาสปอร์ตเล่มเก่า บัตรต่างๆ) ควรสะกดให้ตรงกันทุกเอกสาร',
  },
  {
    q: 'ทำไมสะกดไม่เหมือนที่ครอบครัวใช้กันมา?',
    a: 'หลายครอบครัวสะกดนามสกุลแบบเฉพาะตัวที่ใช้ต่อกันมาก่อนมีหลักราชบัณฑิตฯ ซึ่งไม่ผิด — สามารถใช้แบบที่ครอบครัวใช้ได้ สิ่งสำคัญคือสะกดให้ตรงกันในทุกเอกสาร',
  },
  {
    q: 'วรรณยุกต์และการันต์หายไปไหน?',
    a: 'ตามหลัก RTGS การถอดเสียงจะไม่แสดงวรรณยุกต์ และตัวอักษรที่มีเครื่องหมายการันต์ (์) จะไม่ถูกถอดเพราะไม่ออกเสียง เช่น จันทร์ → Chan, ศักดิ์ → Sak',
  },
  {
    q: 'ชื่อที่กรอกถูกเก็บไว้ไหม?',
    a: 'ไม่ถูกเก็บ การถอดเสียงทำงานในเบราว์เซอร์ของคุณทั้งหมด ไม่มีการส่งชื่อไปยังเซิร์ฟเวอร์ใดๆ',
  },
]

const seoContent = (
  <>
    <section>
      <h2 className="section-title">หลักการถอดชื่อไทยเป็นอังกฤษ</h2>
      <p className="prose-content">
        การเขียนชื่อไทยเป็นภาษาอังกฤษใช้หลักการถอดอักษรไทยเป็นอักษรโรมันแบบถ่ายเสียง (Royal Thai
        General System — RTGS) ของราชบัณฑิตยสภา โดยถอดตามเสียงอ่าน ไม่ใช่ตามตัวสะกด เช่น
        พ ภ ถอดเป็น ph, จ ฉ ช ถอดเป็น ch, สระอือถอดเป็น ue และไม่ใส่เครื่องหมายวรรณยุกต์
      </p>
    </section>
    <section>
      <h2 className="section-title">ตัวอย่างการถอดชื่อ</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {[
          ['สมชาย', 'Somchai'], ['กมล', 'Kamon'], ['ไพลิน', 'Phailin'], ['แก้ว', 'Kaeo'],
          ['จันทร์', 'Chan'], ['ศักดิ์', 'Sak'], ['สงกรานต์', 'Songkran'], ['หนึ่ง', 'Nueng'],
        ].map(([th, en]) => (
          <div key={th} className="tool-card p-3 text-center">
            <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">{th}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">→ {en}</p>
          </div>
        ))}
      </div>
    </section>
  </>
)

export default function ThaiNameToEnglishPage() {
  return (
    <ToolPageLayout tool={tool} faqs={faqs} seoContent={seoContent}>
      <NameRomanTool />
    </ToolPageLayout>
  )
}
