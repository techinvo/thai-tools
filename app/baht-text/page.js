import BahtTextTool from '@/components/bahttext/BahtTextTool'
import ToolPageLayout from '@/components/ToolPageLayout'
import { buildMetadata } from '@/lib/seo'
import { getToolBySlug } from '@/lib/tools'

const tool = getToolBySlug('baht-text')

export const metadata = buildMetadata({
  title: tool.metaTitle,
  description: tool.metaDescription,
  slug: tool.slug,
  keywords: tool.keywords,
})

const faqs = [
  {
    q: 'เครื่องมือนี้ใช้ทำอะไร?',
    a: 'แปลงจำนวนเงินที่เป็นตัวเลข เช่น 1,234.50 ให้เป็นคำอ่านภาษาไทย "หนึ่งพันสองร้อยสามสิบสี่บาทห้าสิบสตางค์" สำหรับใช้ในใบเสร็จรับเงิน ใบกำกับภาษี ใบสำคัญรับเงิน และเช็คธนาคาร',
  },
  {
    q: 'ต่างจากฟังก์ชัน BAHTTEXT ใน Excel อย่างไร?',
    a: 'ผลลัพธ์เหมือนกัน แต่ใช้งานได้ทันทีในเบราว์เซอร์โดยไม่ต้องเปิด Excel เหมาะกับตอนที่ต้องการแปลงเร็วๆ แล้วคัดลอกไปวางในเอกสาร',
  },
  {
    q: 'ทำไม 11 อ่านว่า "สิบเอ็ด" ไม่ใช่ "สิบหนึ่ง"?',
    a: 'ตามหลักภาษาไทย เลข 1 ที่อยู่หลักหน่วยและมีตัวเลขนำหน้า ต้องอ่านว่า "เอ็ด" เช่น 11 = สิบเอ็ด, 101 = หนึ่งร้อยเอ็ด, 1,000,001 = หนึ่งล้านเอ็ด เครื่องมือนี้จัดการกฎนี้ให้ถูกต้องอัตโนมัติ',
  },
  {
    q: 'รองรับจำนวนเงินสูงสุดเท่าไหร่?',
    a: 'รองรับจำนวนเกินล้านล้านบาท (เช่น 100,000,000,000,000 = หนึ่งร้อยล้านล้านบาทถ้วน) และรองรับทศนิยม (สตางค์) พร้อมปัดเศษเป็น 2 ตำแหน่งอัตโนมัติ',
  },
  {
    q: 'ข้อมูลจำนวนเงินที่กรอกปลอดภัยไหม?',
    a: 'ปลอดภัย การแปลงทำงานในเบราว์เซอร์ของคุณ 100% ตัวเลขที่กรอกไม่ถูกส่งไปยังเซิร์ฟเวอร์ใดๆ',
  },
]

const seoContent = (
  <>
    <section>
      <h2 className="section-title">หลักการอ่านจำนวนเงินภาษาไทย</h2>
      <p className="prose-content">
        การเขียนจำนวนเงินเป็นตัวหนังสือในเอกสารทางการเงิน เช่น ใบเสร็จรับเงิน ใบกำกับภาษี หรือเช็ค
        ช่วยป้องกันการแก้ไขตัวเลข กฎสำคัญคือ เลข 1 หลักหน่วยที่มีตัวเลขอื่นนำหน้าอ่านว่า &quot;เอ็ด&quot;
        เลข 2 หลักสิบอ่านว่า &quot;ยี่&quot; และจำนวนเต็มปิดท้ายด้วย &quot;ถ้วน&quot; เมื่อไม่มีสตางค์
      </p>
    </section>
    <section>
      <h2 className="section-title">ตัวอย่างการแปลง</h2>
      <div className="space-y-2">
        {[
          ['500', 'ห้าร้อยบาทถ้วน'],
          ['1,250.75', 'หนึ่งพันสองร้อยห้าสิบบาทเจ็ดสิบห้าสตางค์'],
          ['11,111', 'หนึ่งหมื่นหนึ่งพันหนึ่งร้อยสิบเอ็ดบาทถ้วน'],
          ['2,500,000', 'สองล้านห้าแสนบาทถ้วน'],
        ].map(([num, text]) => (
          <div key={num} className="tool-card p-4">
            <p className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-1">{num} บาท</p>
            <p className="text-xs prose-content">{text}</p>
          </div>
        ))}
      </div>
    </section>
  </>
)

export default function BahtTextPage() {
  return (
    <ToolPageLayout tool={tool} faqs={faqs} seoContent={seoContent}>
      <BahtTextTool />
    </ToolPageLayout>
  )
}
