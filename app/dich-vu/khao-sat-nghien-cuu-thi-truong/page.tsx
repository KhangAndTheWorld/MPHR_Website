import type { Metadata } from 'next'
import { ResearchMethods } from '@/components/service/research-methods'
import { ServiceBenefitsGrid } from '@/components/service/service-benefits-grid'
import { ServiceCommitment } from '@/components/service/service-commitment'
import { ServiceHero } from '@/components/service/service-hero'
import { ServicePackagesGrid } from '@/components/service/service-packages-grid'
import { ServiceSidebar } from '@/components/service/service-sidebar'
import { ServiceTimeline } from '@/components/service/service-timeline'
import { ContactCta } from '@/components/site/contact-cta'
import { FloatingCall } from '@/components/site/floating-call'
import { SiteFooter } from '@/components/site/site-footer'
import { SiteHeader } from '@/components/site/site-header'
import {
  researchCommitment,
  researchHero,
  researchSteps,
  researchToc,
} from '@/lib/site-data'
import {
  researchCommitmentEn,
  researchStepsEn,
} from '@/lib/site-data-en'

export const metadata: Metadata = {
  title: 'Dịch vụ khảo sát & nghiên cứu thị trường chuyên nghiệp | MPHR',
  description:
    'Dịch vụ khảo sát và nghiên cứu thị trường của MPHR: khảo sát khách hàng, định vị thương hiệu, thu nhập thị trường lao động và mức độ hài lòng nhân viên — đa phương thức toàn quốc.',
}

export default function MarketResearchServicePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <ServiceHero {...researchHero} serviceKey="research" variant="style1" />
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:py-24 lg:grid-cols-12">
          <div className="flex flex-col gap-20 lg:col-span-8">
            <ServicePackagesGrid
              id="goi-dich-vu"
              titleId="research-packages-title"
              eyebrow="Gói dịch vụ khảo sát"
              title="Các gói dịch vụ khảo sát thị trường của MPHR"
              description="Thiết kế bài bản từ thu thập insight khách hàng, định vị thương hiệu đến khảo sát lương và mức độ gắn kết nhân sự."
              datasetKey="research"
              customTitle="Khảo sát thiết kế riêng theo mục tiêu nghiên cứu"
              customDescription="MPHR điều chỉnh bảng hỏi, phương pháp chọn mẫu và cấu trúc báo cáo linh hoạt theo đặc thù ngành nghề của doanh nghiệp."
              customCtaLabel="Nhận báo giá"
              en={{
                eyebrow: 'Survey Packages',
                title: 'MPHR Market Research & Survey Packages',
                description:
                  'Thoughtfully structured from customer insights and brand positioning to salary benchmarking and employee engagement surveys.',
                customTitle: 'Custom-designed surveys for your research goals',
                customDescription:
                  'MPHR tailors questionnaires, sampling methods, and reporting structures to your industry.',
                customCtaLabel: 'Get a Quote',
              }}
            />
            <ServiceBenefitsGrid
              id="gia-tri"
              titleId="research-benefits-title"
              eyebrow="Giá trị mang lại"
              title="Khách hàng sẽ nhận được gì?"
              description="Dữ liệu chính xác, báo cáo chuyên sâu và quy trình triển khai nhanh gọn giúp doanh nghiệp tiết kiệm tối đa nguồn lực."
              datasetKey="research"
              columns={3}
              en={{
                eyebrow: 'Value Delivered',
                title: 'What Do Clients Receive?',
                description:
                  'Accurate data, in-depth analytical reports, and agile execution that maximize your internal resource efficiency.',
              }}
            />
            <ResearchMethods />
            <ServiceTimeline
              id="quy-trinh"
              titleId="research-process-title"
              eyebrow="Quy trình triển khai"
              title="Quy trình cung cấp dịch vụ khảo sát & nghiên cứu thị trường"
              description="Sáu bước rõ ràng từ tiếp nhận yêu cầu, phản hồi phương án trong 24 giờ đến bàn giao báo cáo đánh giá."
              steps={researchSteps}
              en={{
                eyebrow: 'Execution Process',
                title: 'Survey & Market Research Delivery Process',
                description:
                  'Six clear steps from brief intake and 24-hour methodology proposal to final analytical report handover.',
                steps: researchStepsEn,
              }}
            />
            <ServiceCommitment {...researchCommitment} en={researchCommitmentEn} />
          </div>
          <div className="lg:col-span-4">
            <ServiceSidebar
              currentHref="/dich-vu/khao-sat-nghien-cuu-thi-truong"
              toc={researchToc}
              ctaTitle="Nhận phương án khảo sát phù hợp trong 24 giờ"
              ctaEmailSubject="Tư vấn dịch vụ Khảo sát & nghiên cứu thị trường"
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
