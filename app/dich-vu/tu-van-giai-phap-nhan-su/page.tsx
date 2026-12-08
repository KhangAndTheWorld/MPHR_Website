import type { Metadata } from 'next'
import { ConsultingBenefits } from '@/components/service/consulting-benefits'
import { ConsultingPackages } from '@/components/service/consulting-packages'
import { ConsultingReasons } from '@/components/service/consulting-reasons'
import { ServiceCommitment } from '@/components/service/service-commitment'
import { ServiceHero } from '@/components/service/service-hero'
import { ServiceSidebar } from '@/components/service/service-sidebar'
import { ServiceTimeline } from '@/components/service/service-timeline'
import { ContactCta } from '@/components/site/contact-cta'
import { FloatingCall } from '@/components/site/floating-call'
import { SiteFooter } from '@/components/site/site-footer'
import { SiteHeader } from '@/components/site/site-header'
import {
  consultingCommitment,
  consultingHero,
  consultingSteps,
  consultingToc,
} from '@/lib/site-data'
import {
  consultingCommitmentEn,
  consultingStepsEn,
} from '@/lib/site-data-en'

export const metadata: Metadata = {
  title: 'Dịch vụ tư vấn giải pháp nhân sự chuyên nghiệp | MPHR',
  description:
    'Dịch vụ tư vấn giải pháp nhân sự của MPHR: lập kế hoạch tuyển dụng và định biên, chuẩn hoá chế độ chính sách, tư vấn luật lao động, bảo hiểm, thuế và hỗ trợ pháp lý văn phòng đại diện.',
}

export default function ConsultingServicePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <ServiceHero {...consultingHero} serviceKey="consulting" variant="style2" />
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:py-24 lg:grid-cols-12">
          <div className="flex flex-col gap-20 lg:col-span-8">
            <ConsultingReasons />
            <ConsultingPackages />
            <ConsultingBenefits />
            <ServiceTimeline
              id="quy-trinh"
              titleId="consulting-process-title"
              eyebrow="Quy trình triển khai"
              title="Quy trình cung cấp dịch vụ tư vấn giải pháp nhân sự của MPHR"
              description="Sáu bước minh bạch từ khảo sát thực tế, báo giá, triển khai nghiệm thu theo giai đoạn đến hỗ trợ sau hợp đồng."
              steps={consultingSteps}
              en={{
                eyebrow: 'Delivery Process',
                title: 'MPHR HR Solutions Consulting Process',
                description:
                  'Six transparent steps from on-site diagnostics and quotation to milestone acceptance and post-contract advisory.',
                steps: consultingStepsEn,
              }}
            />
            <ServiceCommitment {...consultingCommitment} en={consultingCommitmentEn} />
          </div>
          <div className="lg:col-span-4">
            <ServiceSidebar
              currentHref="/dich-vu/tu-van-giai-phap-nhan-su"
              toc={consultingToc}
              ctaTitle="Nhận phương án tư vấn nhân sự phù hợp"
              ctaEmailSubject="Tư vấn giải pháp nhân sự"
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
