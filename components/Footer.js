import Link from 'next/link'
import { tools } from '@/lib/tools'

export default function Footer() {
  const yearBe = new Date().getFullYear() + 543

  return (
    <footer className="border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50 mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 font-semibold text-gray-900 dark:text-gray-100 mb-3">
              <span>🇹🇭</span>
              <span>ToolThai</span>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
              รวมเครื่องมือออนไลน์ฟรีสำหรับคนไทย ใช้งานได้ทันที ไม่ต้องสมัครสมาชิก
              ทุกอย่างทำงานในเบราว์เซอร์ของคุณ
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3">เครื่องมือ</h3>
            <ul className="space-y-2">
              {tools.map((tool) => (
                <li key={tool.slug}>
                  <Link href={`/${tool.slug}`} className="text-sm text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    {tool.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3">เกี่ยวกับเรา</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-sm text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  เกี่ยวกับ ToolThai
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="text-sm text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  นโยบายความเป็นส่วนตัว
                </Link>
              </li>
            </ul>
            <div className="mt-4">
              <p className="text-xs text-gray-400 dark:text-gray-600 leading-relaxed">
                เครื่องมือทุกตัวทำงานในเบราว์เซอร์ 100% ข้อมูลของคุณไม่ถูกส่งมายังเซิร์ฟเวอร์ของเรา
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 dark:border-gray-800 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-400 dark:text-gray-600">
            © พ.ศ. {yearBe} ToolThai — เครื่องมือออนไลน์เพื่อคนไทย
          </p>
          <p className="text-sm text-gray-400 dark:text-gray-600">
            เร็ว · ฟรี · เป็นส่วนตัว
          </p>
        </div>
      </div>
    </footer>
  )
}
