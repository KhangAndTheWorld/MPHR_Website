import type { Metadata } from 'next'
import { ClientsPageClient } from '@/components/site/clients-page-client'
import { ContactCta } from '@/components/site/contact-cta'
import { SiteFooter } from '@/components/site/site-footer'
import { SiteHeader } from '@/components/site/site-header'

export const metadata: Metadata = {
  title: 'Khách hàng & Đối tác tiêu biểu | MPHR',
  description:
    'MPHR đồng hành cùng các doanh nghiệp hàng đầu tại Việt Nam như Acecook, Be Group, EVN, TPBank, Panasonic, Kangaroo, Daikin, Toyota, Ford, JACCS trên đa dạng lĩnh vực.',
}

export default function ClientsPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <ClientsPageClient />
        <ContactCta />
      </main>
      <SiteFooter />
    </>
  )
}
