import type { Metadata } from 'next'
import { ContactCta } from '@/components/site/contact-cta'
import { SiteFooter } from '@/components/site/site-footer'
import { SiteHeader } from '@/components/site/site-header'
import { WhyUsPageClient } from '@/components/site/why-us-page-client'

export const metadata: Metadata = {
  title: 'Lý do chọn MPHR – Giải pháp nhân sự tối ưu | MPHR',
  description:
    'Khám phá 6 lý do doanh nghiệp tin chọn MPHR: chuyên môn hóa tăng năng suất, tiết kiệm chi phí, tiết kiệm thời gian, giảm thiểu rủi ro, tập trung giá trị cốt lõi và tăng tính linh hoạt.',
}

export default function WhyUsPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <WhyUsPageClient />
        <ContactCta />
      </main>
      <SiteFooter />
    </>
  )
}
