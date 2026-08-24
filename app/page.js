import Link from 'next/link'
import ToolSearch from '@/components/ToolSearch'
import FAQSection from '@/components/FAQSection'
import AdPlaceholder from '@/components/AdPlaceholder'
import { tools } from '@/lib/tools'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://th.dev-tools-hub.website'

export const metadata = {
  title: 'ToolThai - รวมเครื่องมือออนไลน์ฟรี สำหรับคนไทย',
  description: 'เครื่องมือออนไลน์ฟรีสำหรับคนไทย แปลง พ.ศ. เป็น ค.ศ. แปลงตัวเลขเป็นตัวหนังสือ (บาท) คำนวณที่ดิน ไร่ งาน ตารางวา คำนวณอายุ ใช้งานทันที ไม่ต้องสมัครสมาชิก',
  alternates: { canonical: siteUrl },
  openGraph: {
    title: 'ToolThai - รวมเครื่องมือออนไลน์ฟรี สำหรับคนไทย',
    description: 'แปลง พ.ศ.-ค.ศ. บาทเป็นตัวหนังสือ คำนวณที่ดิน คำนวณอายุ ฟรี ใช้งานทันที',
    url: siteUrl,
  },
}

const homepageFaqs = [
  {
    q: 'เครื่องมือทั้งหมดใช้ฟรีไหม?',
    a: 'ฟรีทั้งหมด ไม่ต้องสมัครสมาชิก ไม่ต้องล็อกอิน เปิดหน้าเว็บแล้วใช้งานได้ทันที',
  },
  {
    q: 'ข้อมูลที่กรอกปลอดภัยไหม?',
    a: 'ปลอดภัย เครื่องมือทุกตัวทำงานในเบราว์เซอร์ของคุณ 100% ข้อมูลที่กรอกไม่ถูกส่งไปยังเซิร์ฟเวอร์ใดๆ เราไม่เก็บ ไม่บันทึก และไม่เห็นข้อมูลของคุณ',
  },
  {
    q: 'ใช้บนมือถือได้ไหม?',
    a: 'ได้ ทุกเครื่องมือรองรับทั้งมือถือ แท็บเล็ต และคอมพิวเตอร์ บนเบราว์เซอร์รุ่นใหม่ทุกตัว เช่น Chrome, Safari, Edge และ Firefox',
  },
  {
    q: 'จะมีเครื่องมือเพิ่มอีกไหม?',
    a: 'มีแน่นอน เรากำลังทยอยเพิ่มเครื่องมือใหม่ที่คนไทยใช้บ่อยอย่างต่อเนื่อง เช่น เครื่องคำนวณเงินเดือนสุทธิ ประกันสังคม และแปลงชื่อไทยเป็นอังกฤษ',
  },
  {
    q: 'ใช้แบบออฟไลน์ได้ไหม?',
    a: 'เมื่อโหลดหน้าเว็บเสร็จแล้ว เครื่องมือส่วนใหญ่ทำงานได้โดยไม่ต้องต่ออินเทอร์เน็ต เพราะการประมวลผลทั้งหมดอยู่ในเบราว์เซอร์ของคุณ',
  },
]

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'ToolThai',
  url: siteUrl,
  description: 'รวมเครื่องมือออนไลน์ฟรีสำหรับคนไทย แปลง พ.ศ.-ค.ศ. บาทเป็นตัวหนังสือ คำนวณที่ดิน คำนวณอายุ',
  inLanguage: 'th',
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: `${siteUrl}/#tools`,
    },
    'query-input': 'required name=search_term_string',
  },
}

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'ToolThai',
  url: siteUrl,
  logo: {
    '@type': 'ImageObject',
    url: `${siteUrl}/icon`,
    width: 96,
    height: 96,
  },
}

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />

      {/* Hero */}
      <section className="border-b border-gray-100 dark:border-gray-800/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-full text-xs text-blue-700 dark:text-blue-400 font-medium mb-6">
            <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse" />
            เครื่องมือฟรี {tools.length} ตัว · ไม่ต้องสมัครสมาชิก · ข้อมูลไม่ออกจากเครื่องคุณ
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-gray-100 tracking-tight mb-4">
            เครื่องมือออนไลน์ฟรี สำหรับคนไทย
          </h1>
          <p className="text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed mb-10">
            แปลง พ.ศ.-ค.ศ. · แปลงตัวเลขเป็นตัวหนังสือ · คำนวณที่ดิน ไร่ งาน ตารางวา · คำนวณอายุ
            ใช้งานได้ทันที รวดเร็ว และเป็นส่วนตัว — ข้อมูลของคุณไม่ถูกส่งไปที่ไหน
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link href="/year-converter" className="btn-primary text-base px-6 py-2.5">
              แปลง พ.ศ. เป็น ค.ศ.
            </Link>
            <Link href="#tools" className="btn-secondary text-base px-6 py-2.5">
              ดูเครื่องมือทั้งหมด
            </Link>
          </div>
        </div>
      </section>

      {/* Ad slot below hero */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8">
        <AdPlaceholder position="below-tool" />
      </div>

      {/* Tools grid */}
      <section id="tools" className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            เครื่องมือทั้งหมด
          </h2>
          <p className="text-gray-500 dark:text-gray-400">
            ทุกเครื่องมือทำงานในเบราว์เซอร์ของคุณ — ข้อมูลไม่ถูกส่งออกจากเครื่อง
          </p>
        </div>
        <ToolSearch />
      </section>

      {/* Why section */}
      <section className="border-t border-gray-100 dark:border-gray-800/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-10 text-center">
            ทำไมต้อง ToolThai?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: '🇹🇭', title: 'ทำเพื่อคนไทย', desc: 'เครื่องมือที่เข้าใจ พ.ศ. ไร่ งาน วา และบาท — สิ่งที่เครื่องมือฝรั่งไม่มี' },
              { icon: '🔒', title: 'เป็นส่วนตัว', desc: 'ทุกเครื่องมือทำงานในเบราว์เซอร์ 100% ข้อมูลไม่ถูกส่งไปเซิร์ฟเวอร์' },
              { icon: '⚡', title: 'เร็วทันใจ', desc: 'ไม่ต้องรอโหลด ไม่ต้องรอเซิร์ฟเวอร์ กรอกปุ๊บได้ผลปั๊บ' },
              { icon: '🆓', title: 'ฟรีตลอด', desc: 'ไม่ต้องสมัครสมาชิก ไม่มีค่าใช้จ่าย เปิดแล้วใช้ได้เลย' },
            ].map((item) => (
              <div key={item.title} className="text-center">
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-1.5 text-sm">{item.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ad slot */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <AdPlaceholder position="below-faq" />
      </div>

      {/* FAQ */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <FAQSection faqs={homepageFaqs} />
      </section>
    </>
  )
}
