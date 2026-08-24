import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'นโยบายความเป็นส่วนตัว - ToolThai',
  description: 'นโยบายความเป็นส่วนตัวของ ToolThai — เครื่องมือทุกตัวทำงานในเบราว์เซอร์ ข้อมูลที่กรอกไม่ถูกส่งมายังเซิร์ฟเวอร์ รายละเอียดเกี่ยวกับคุกกี้และโฆษณา',
  slug: 'privacy-policy',
})

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">นโยบายความเป็นส่วนตัว</h1>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">อัปเดตล่าสุด: 24 สิงหาคม พ.ศ. 2569</p>

      <div className="space-y-8">
        <section>
          <h2 className="section-title">ข้อมูลที่คุณกรอกในเครื่องมือ</h2>
          <p className="prose-content">
            เครื่องมือทุกตัวบน ToolThai ทำงานในเบราว์เซอร์ของคุณ 100% (client-side)
            ตัวเลข ข้อความ วันเกิด หรือข้อมูลใดๆ ที่คุณกรอก <strong>ไม่ถูกส่งมายังเซิร์ฟเวอร์ของเรา</strong>
            เราไม่สามารถเห็น เก็บ หรือบันทึกข้อมูลเหล่านั้นได้ เมื่อคุณปิดหน้าเว็บ ข้อมูลจะหายไปทันที
          </p>
        </section>

        <section>
          <h2 className="section-title">ข้อมูลที่เก็บโดยอัตโนมัติ</h2>
          <p className="prose-content">
            เราใช้บริการวิเคราะห์การเข้าชม (analytics) เพื่อทำความเข้าใจว่าหน้าไหนมีผู้ใช้มากน้อยเพียงใด
            ข้อมูลที่เก็บเป็นข้อมูลเชิงสถิติที่ไม่ระบุตัวตน เช่น จำนวนการเข้าชมหน้า ประเภทอุปกรณ์
            และประเทศที่เข้าชม เราไม่เก็บข้อมูลส่วนบุคคลที่ระบุตัวตนได้
          </p>
        </section>

        <section>
          <h2 className="section-title">คุกกี้และโฆษณา</h2>
          <p className="prose-content">
            เว็บไซต์นี้อาจแสดงโฆษณาผ่านบริการของบุคคลที่สาม เช่น Google AdSense
            ซึ่งอาจใช้คุกกี้เพื่อแสดงโฆษณาที่เกี่ยวข้องกับความสนใจของคุณ
            Google และพันธมิตรอาจใช้คุกกี้โฆษณาตามนโยบายของ Google
            คุณสามารถตั้งค่าการปิดโฆษณาแบบปรับตามความสนใจได้ที่{' '}
            <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline">
              Google Ads Settings
            </a>
          </p>
        </section>

        <section>
          <h2 className="section-title">การตั้งค่าที่บันทึกในเครื่องคุณ</h2>
          <p className="prose-content">
            เราอาจบันทึกการตั้งค่าบางอย่าง เช่น โหมดสว่าง/มืด ไว้ใน localStorage
            ของเบราว์เซอร์คุณ ข้อมูลนี้อยู่ในเครื่องของคุณเท่านั้นและลบได้ทุกเมื่อผ่านการล้างข้อมูลเบราว์เซอร์
          </p>
        </section>

        <section>
          <h2 className="section-title">ติดต่อเรา</h2>
          <p className="prose-content">
            หากมีคำถามเกี่ยวกับนโยบายความเป็นส่วนตัวนี้ สามารถติดต่อได้ผ่านหน้า
            เกี่ยวกับเรา ของเว็บไซต์
          </p>
        </section>
      </div>
    </div>
  )
}
