import type { Metadata } from 'next'
import { AboutPageClient } from '@/components/site/about-page-client'
import { ContactCta } from '@/components/site/contact-cta'
import { SiteFooter } from '@/components/site/site-footer'
import { SiteHeader } from '@/components/site/site-header'

export const metadata: Metadata = {
  title: 'Giới thiệu về MPHR – Công ty Cổ phần Nguồn lực MP',
  description:
    'Thành lập ngày 13/11/2017 thuộc Hệ sinh thái MP Group, MPHR cung cấp giải pháp quản trị nhân sự toàn diện: 100+ dự án, 300+ nhân sự cho thuê/năm, 3.000+ nhân sự cung ứng.',
}

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <AboutPageClient />
        <ContactCta />
      </main>
      <SiteFooter />
    </>
  )
}
