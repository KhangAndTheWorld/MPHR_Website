import type { Metadata } from 'next'
import { RecruitmentAdvantages } from '@/components/service/recruitment-advantages'
import { RecruitmentChallenges } from '@/components/service/recruitment-challenges'
import { RecruitmentPackages } from '@/components/service/recruitment-packages'
import { RecruitmentProcess } from '@/components/service/recruitment-process'
import { ServiceCommitment } from '@/components/service/service-commitment'
import { ServiceHero } from '@/components/service/service-hero'
import { ServiceSidebar } from '@/components/service/service-sidebar'
import { ContactCta } from '@/components/site/contact-cta'
import { FloatingCall } from '@/components/site/floating-call'
import { SiteFooter } from '@/components/site/site-footer'
import { SiteHeader } from '@/components/site/site-header'
import {
  recruitmentCommitment,
  recruitmentHero,
  recruitmentToc,
} from '@/lib/site-data'
import { recruitmentCommitmentEn } from '@/lib/site-data-en'

export const metadata: Metadata = {
  title: 'Dịch vụ tuyển dụng nhân sự trọn gói | MPHR',
  description:
    'Dịch vụ tuyển dụng nhân sự trọn gói của MPHR: từ lao động phổ thông, trung cấp đến quản lý cấp cao và RPO — phản hồi trong 24h, gửi hồ sơ 7–21 ngày, bảo hành ứng viên.',
}

export default function RecruitmentServicePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <ServiceHero {...recruitmentHero} serviceKey="recruitment" variant="style1" />
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:py-24 lg:grid-cols-12">
          <div className="flex flex-col gap-20 lg:col-span-8">
            <RecruitmentAdvantages />
            <RecruitmentChallenges />
            <RecruitmentPackages />
            <RecruitmentProcess />
            <ServiceCommitment {...recruitmentCommitment} en={recruitmentCommitmentEn} />
          </div>
          <div className="lg:col-span-4">
            <ServiceSidebar
              currentHref="/dich-vu/tuyen-dung-nhan-su"
              toc={recruitmentToc}
              ctaTitle="Nhận phương án tuyển dụng phù hợp trong 24 giờ"
              ctaEmailSubject="Tư vấn dịch vụ Tuyển dụng nhân sự"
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
