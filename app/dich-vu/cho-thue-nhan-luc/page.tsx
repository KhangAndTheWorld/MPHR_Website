import type { Metadata } from 'next'
import { ServiceCommitment } from '@/components/service/service-commitment'
import { ServiceHero } from '@/components/service/service-hero'
import { ServiceSidebar } from '@/components/service/service-sidebar'
import { StaffingAdvantages } from '@/components/service/staffing-advantages'
import { StaffingOverview } from '@/components/service/staffing-overview'
import { StaffingPackages } from '@/components/service/staffing-packages'
import { StaffingRoles } from '@/components/service/staffing-roles'
import { ContactCta } from '@/components/site/contact-cta'
import { FloatingCall } from '@/components/site/floating-call'
import { SiteFooter } from '@/components/site/site-footer'
import { SiteHeader } from '@/components/site/site-header'
import {
  staffingCommitment,
  staffingHero,
  staffingToc,
} from '@/lib/site-data'
import { staffingCommitmentEn } from '@/lib/site-data-en'

export const metadata: Metadata = {
  title: 'Dịch vụ cho thuê nhân lực đa ngành, trọn gói | MPHR',
  description:
    'Dịch vụ cho thuê nhân lực chuyên nghiệp của MPHR: cung ứng lao động phổ thông, thời vụ, ngắn hạn, dài hạn và nhân sự quản lý — đúng tiến độ, tối ưu chi phí, minh bạch pháp lý.',
}

export default function StaffingServicePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <ServiceHero {...staffingHero} serviceKey="staffing" variant="style2" />
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:py-24 lg:grid-cols-12">
          <div className="flex flex-col gap-20 lg:col-span-8">
            <StaffingOverview />
            <StaffingPackages />
            <StaffingAdvantages />
            <StaffingRoles />
            <ServiceCommitment {...staffingCommitment} en={staffingCommitmentEn} />
          </div>
          <div className="lg:col-span-4">
            <ServiceSidebar
              currentHref="/dich-vu/cho-thue-nhan-luc"
              toc={staffingToc}
              ctaTitle="Nhận phương án nhân sự phù hợp trong 24 giờ"
              ctaEmailSubject="Tư vấn dịch vụ Cho thuê nhân lực"
            />
          </div>
        </div>
        <ContactCta />
      </main>
      <SiteFooter />
      <FloatingCall />
    </>
  )
}
