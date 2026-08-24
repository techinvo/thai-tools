import Link from 'next/link'
import { buildMetadata } from '@/lib/seo'
import { tools } from '@/lib/tools'

export const metadata = buildMetadata({
  title: 'เกี่ยวกับ ToolThai - เครื่องมือออนไลน์เพื่อคนไทย',
  description: 'ToolThai คือเว็บรวมเครื่องมือออนไลน์ฟรีสำหรับคนไทย ที่เข้าใจ พ.ศ. ไร่ งาน วา และบาท ทุกเครื่องมือทำงานในเบราว์เซอร์ ไม่เก็บข้อมูลผู้ใช้',
  slug: 'about',
})

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-6">เกี่ยวกับ ToolThai</h1>

      <div className="space-y-8">
        <section>
          <h2 className="section-title">เราคือใคร</h2>
          <p className="prose-content">
            ToolThai คือเว็บรวมเครื่องมือออนไลน์ฟรีที่สร้างขึ้นเพื่อคนไทยโดยเฉพาะ
            เราเชื่อว่างานเล็กๆ ในชีวิตประจำวัน เช่น การแปลงปี พ.ศ. เป็น ค.ศ.
            การเขียนจำนวนเงินเป็นตัวหนังสือในใบเสร็จ หรือการแปลงหน่วยที่ดินจากโฉนด
            ไม่ควรต้องเปิดโปรแกรมใหญ่ๆ หรือจำสูตรให้ยุ่งยาก — เปิดเว็บ กรอกตัวเลข ได้คำตอบ จบ
          </p>
        </section>

        <section>
          <h2 className="section-title">สิ่งที่เราให้ความสำคัญ</h2>
          <ul className="space-y-3">
            {[
              ['🇹🇭 เข้าใจบริบทไทย', 'เครื่องมือของเราเข้าใจ พ.ศ. ไร่ งาน ตารางวา บาท สตางค์ และปีนักษัตร — สิ่งที่เครื่องมือต่างประเทศไม่มี'],
              ['🔒 ความเป็นส่วนตัวมาก่อน', 'เครื่องมือทุกตัวทำงานในเบราว์เซอร์ของคุณ 100% ข้อมูลที่กรอกไม่ถูกส่งมายังเซิร์ฟเวอร์ของเรา'],
              ['⚡ เร็วและเรียบง่าย', 'ไม่ต้องสมัครสมาชิก ไม่ต้องรอโหลด เปิดหน้าเว็บแล้วใช้งานได้ทันทีบนทุกอุปกรณ์'],
            ].map(([title, desc]) => (
              <li key={title} className="tool-card p-4">
                <p className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-1">{title}</p>
                <p className="text-sm prose-content">{desc}</p>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="section-title">เครื่องมือของเรา</h2>
          <ul className="space-y-2">
            {tools.map((tool) => (
              <li key={tool.slug}>
                <Link href={`/${tool.slug}`} className="text-blue-600 dark:text-blue-400 hover:underline">
                  {tool.icon} {tool.name}
                </Link>
                <span className="text-sm text-gray-500 dark:text-gray-400"> — {tool.description}</span>
              </li>
            ))}
          </ul>
          <p className="prose-content mt-4">
            และเรากำลังทยอยเพิ่มเครื่องมือใหม่ที่คนไทยใช้บ่อยอย่างต่อเนื่อง
          </p>
        </section>
      </div>
    </div>
  )
}
