import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Be_Vietnam_Pro } from 'next/font/google'
import { FloatingCall } from '@/components/site/floating-call'
import { ScrollToTop } from '@/components/site/scroll-to-top'
import { LanguageProvider } from '@/lib/language-context'
import './globals.css'

const beVietnam = Be_Vietnam_Pro({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-be-vietnam',
})

export const metadata: Metadata = {
  title: 'MPHR – Giải pháp nhân sự toàn diện cho doanh nghiệp',
  description:
    'Công ty Cổ phần Nguồn lực MP (MPHR): cho thuê lại lao động, quản lý nhân sự, thuê ngoài tuyển dụng, tư vấn giải pháp nhân sự và phần mềm HRM360.',
  generator: 'v0.app',
  icons: {
    icon: [{ url: '/images/logo_small.png', type: 'image/png' }],
    shortcut: '/images/logo_small.png',
    apple: '/images/logo_small.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#12306b',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="vi" className={`${beVietnam.variable} bg-background`}>
      <body className="font-sans antialiased">
        <LanguageProvider>
          <ScrollToTop />
          {children}
          <FloatingCall />
          {process.env.NODE_ENV === 'production' && <Analytics />}
        </LanguageProvider>
      </body>
    </html>
  )
}
