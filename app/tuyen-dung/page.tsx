import type { Metadata } from 'next'
import { JobListClient } from '@/components/careers/job-list-client'
import { ContactCta } from '@/components/site/contact-cta'
import { SiteFooter } from '@/components/site/site-footer'
import { SiteHeader } from '@/components/site/site-header'

export const metadata: Metadata = {
  title: 'Tuyển dụng – Cơ hội nghề nghiệp | MPHR',
  description:
    'Danh sách các vị trí đang tuyển dụng tại MPHR và đối tác: toàn thời gian, bán thời gian tại TP.HCM, Hà Nội, Đà Nẵng. Ứng tuyển trực tuyến nhanh chóng.',
}

export default function CareersListPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <JobListClient />
        <ContactCta />
      </main>
      <SiteFooter />
    </>
  )
}
