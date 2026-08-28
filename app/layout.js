import './globals.css'
import { Noto_Sans_Thai } from 'next/font/google'
import { JetBrains_Mono } from 'next/font/google'
import { Analytics as VercelAnalytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/components/ThemeProvider'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Analytics from '@/components/Analytics'

const adsenseClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT

const notoThai = Noto_Sans_Thai({
  subsets: ['thai', 'latin'],
  variable: '--font-inter',
  display: 'swap',
})

const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
  weight: ['400', '500'],
})

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://dev-tools-hub.website/th'

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'ToolThai - รวมเครื่องมือออนไลน์ฟรี สำหรับคนไทย',
    template: '%s | ToolThai',
  },
  description: 'เครื่องมือออนไลน์ฟรีสำหรับคนไทย แปลง พ.ศ. เป็น ค.ศ. แปลงตัวเลขเป็นตัวหนังสือ (บาทเป็นข้อความ) คำนวณพื้นที่ที่ดิน ไร่ งาน ตารางวา คำนวณอายุ ใช้งานฟรี ไม่ต้องสมัครสมาชิก',
  keywords: ['แปลง พ.ศ. เป็น ค.ศ.', 'บาทเป็นตัวหนังสือ', 'คำนวณที่ดิน', 'ไร่ งาน ตารางวา', 'คำนวณอายุ', 'เครื่องมือออนไลน์', 'เครื่องมือออนไลน์ฟรี'],
  authors: [{ name: 'ToolThai' }],
  creator: 'ToolThai',
  openGraph: {
    type: 'website',
    locale: 'th_TH',
    url: siteUrl,
    siteName: 'ToolThai',
    title: 'ToolThai - รวมเครื่องมือออนไลน์ฟรี สำหรับคนไทย',
    description: 'แปลง พ.ศ.-ค.ศ. บาทเป็นตัวหนังสือ คำนวณที่ดิน คำนวณอายุ และเครื่องมือฟรีอีกมากมาย ใช้งานได้ทันที ไม่ต้องสมัครสมาชิก',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ToolThai - รวมเครื่องมือออนไลน์ฟรี สำหรับคนไทย',
    description: 'เครื่องมือออนไลน์ฟรีสำหรับคนไทย ใช้งานได้ทันที',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="th" suppressHydrationWarning className={`${notoThai.variable} ${mono.variable}`}>
      <head>
        {adsenseClient && (
          <>
            <meta name="google-adsense-account" content={adsenseClient} />
            <script
              async
              src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClient}`}
              crossOrigin="anonymous"
            />
          </>
        )}
      </head>
      <body className="font-sans">
        <ThemeProvider>
          <div className="min-h-screen flex flex-col bg-white dark:bg-gray-950">
            <Navbar />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProvider>
        <Analytics />
        <VercelAnalytics />
      </body>
    </html>
  )
}
