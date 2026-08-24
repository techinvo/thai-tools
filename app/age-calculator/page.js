import AgeCalcTool from '@/components/agecalc/AgeCalcTool'
import ToolPageLayout from '@/components/ToolPageLayout'
import { buildMetadata } from '@/lib/seo'
import { getToolBySlug } from '@/lib/tools'

const tool = getToolBySlug('age-calculator')

export const metadata = buildMetadata({
  title: tool.metaTitle,
  description: tool.metaDescription,
  slug: tool.slug,
  keywords: tool.keywords,
})

const faqs = [
  {
    q: 'คำนวณอายุจากปี พ.ศ. ได้ไหม?',
    a: 'ได้ เครื่องมือนี้ออกแบบมาสำหรับปี พ.ศ. โดยเฉพาะ กรอกวันเดือนปีเกิดเป็น พ.ศ. ได้เลย ระบบแปลงและคำนวณให้อัตโนมัติ',
  },
  {
    q: 'อายุนับแบบ ปี เดือน วัน คิดอย่างไร?',
    a: 'นับจากวันเกิดถึงวันปัจจุบันแบบปฏิทินจริง เช่น เกิด 15 พฤษภาคม 2538 วันนี้ 24 สิงหาคม 2569 จะได้อายุ 31 ปี 3 เดือน 9 วัน โดยระบบจัดการเดือนที่มีจำนวนวันไม่เท่ากันและปีอธิกสุรทินให้ถูกต้อง',
  },
  {
    q: 'รู้ได้อย่างไรว่าเกิดวันอะไร (จันทร์-อาทิตย์)?',
    a: 'ระบบคำนวณจากปฏิทินจริงและแสดงให้อัตโนมัติว่าวันเกิดของคุณตรงกับวันอะไรในสัปดาห์ ซึ่งหลายคนใช้ดูสีมงคลหรือพระประจำวันเกิด',
  },
  {
    q: 'ปีนักษัตรของฉันคือปีอะไร?',
    a: 'ระบบแสดงปีนักษัตร (ชวด ฉลู ขาล เถาะ ฯลฯ) จากปี พ.ศ. ที่เกิดให้อัตโนมัติ',
  },
  {
    q: 'ข้อมูลวันเกิดที่กรอกถูกเก็บไว้ไหม?',
    a: 'ไม่ถูกเก็บ การคำนวณทั้งหมดทำในเบราว์เซอร์ของคุณ ไม่มีการส่งข้อมูลไปเซิร์ฟเวอร์',
  },
]

const seoContent = (
  <>
    <section>
      <h2 className="section-title">เครื่องคำนวณอายุสำหรับคนไทย</h2>
      <p className="prose-content">
        คำนวณอายุจริงแบบละเอียดเป็น ปี เดือน วัน จากวันเดือนปีเกิดในระบบ พ.ศ. ที่คนไทยคุ้นเคย
        ไม่ต้องแปลงเป็น ค.ศ. ก่อน ใช้ได้ทั้งการกรอกเอกสารราชการ สมัครงาน สมัครเรียน
        เช็คอายุครบเกณฑ์ต่างๆ พร้อมข้อมูลเสริมทั้งวันในสัปดาห์ที่เกิด ปีนักษัตร
        และนับถอยหลังถึงวันเกิดปีถัดไป
      </p>
    </section>
  </>
)

export default function AgeCalculatorPage() {
  return (
    <ToolPageLayout tool={tool} faqs={faqs} seoContent={seoContent}>
      <AgeCalcTool />
    </ToolPageLayout>
  )
}
