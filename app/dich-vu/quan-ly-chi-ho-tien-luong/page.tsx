import type { Metadata } from 'next'
import { PayrollAudience } from '@/components/service/payroll-audience'
import { PayrollBenefits } from '@/components/service/payroll-benefits'
import { PayrollPackages } from '@/components/service/payroll-packages'
import { PayrollProcess } from '@/components/service/payroll-process'
import { RelatedArticles } from '@/components/service/related-articles'
import { ServiceHero } from '@/components/service/service-hero'
import { ServiceSidebar } from '@/components/service/service-sidebar'
import { ContactCta } from '@/components/site/contact-cta'
import { FloatingCall } from '@/components/site/floating-call'
import { SiteFooter } from '@/components/site/site-footer'
import { SiteHeader } from '@/components/site/site-header'
import { payrollHero } from '@/lib/payroll-data'

export const metadata: Metadata = {
  title: 'Dịch vụ quản lý & chi hộ tiền lương, chính sách nhân sự | MPHR',
  description:
    'Dịch vụ Payroll trọn gói của MPHR: quản lý hợp đồng lao động, tính và chi trả lương, bảo hiểm, thuế TNCN — nhanh chóng, chính xác, bảo mật và tuân thủ pháp luật.',
}

export default function PayrollServicePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <ServiceHero {...payrollHero} serviceKey="payroll" variant="style1" />
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:py-24 lg:grid-cols-12">
          <div className="flex flex-col gap-20 lg:col-span-8">
            <PayrollPackages />
            <PayrollBenefits />
            <PayrollAudience />
            <PayrollProcess />
            <RelatedArticles />
          </div>
          <div className="lg:col-span-4">
            <ServiceSidebar />
          </div>
        </div>
        <ContactCta />
      </main>
      <SiteFooter />
      <FloatingCall />
    </>
  )
}
