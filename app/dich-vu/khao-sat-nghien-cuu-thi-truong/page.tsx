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
  researchBenefits,
  researchCommitment,
  researchHero,
  researchPackages,
  researchSteps,
  researchToc,
} from '@/lib/site-data'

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
        <ServiceHero {...researchHero} variant="style1" />
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:py-24 lg:grid-cols-12">
          <div className="flex flex-col gap-20 lg:col-span-8">
            <ServicePackagesGrid
              id="goi-dich-vu"
              titleId="research-packages-title"
              eyebrow="Gói dịch vụ khảo sát"
              title="Các gói dịch vụ khảo sát thị trường của MPHR"
              description="Thiết kế bài bản từ thu thập insight khách hàng, định vị thương hiệu đến khảo sát lương và mức độ gắn kết nhân sự."
              packages={researchPackages}
              customTitle="Khảo sát thiết kế riêng theo mục tiêu nghiên cứu"
              customDescription="MPHR điều chỉnh bảng hỏi, phương pháp chọn mẫu và cấu trúc báo cáo linh hoạt theo đặc thù ngành nghề của doanh nghiệp."
              customCtaLabel="Nhận báo giá"
            />
            <ServiceBenefitsGrid
              id="gia-tri"
              titleId="research-benefits-title"
              eyebrow="Giá trị mang lại"
              title="Khách hàng sẽ nhận được gì?"
              description="Dữ liệu chính xác, báo cáo chuyên sâu và quy trình triển khai nhanh gọn giúp doanh nghiệp tiết kiệm tối đa nguồn lực."
              items={researchBenefits}
              columns={3}
            />
            <ResearchMethods />
            <ServiceTimeline
              id="quy-trinh"
              titleId="research-process-title"
              eyebrow="Quy trình triển khai"
              title="Quy trình cung cấp dịch vụ khảo sát & nghiên cứu thị trường"
              description="Sáu bước rõ ràng từ tiếp nhận yêu cầu, phản hồi phương án trong 24 giờ đến bàn giao báo cáo đánh giá."
              steps={researchSteps}
            />
            <ServiceCommitment {...researchCommitment} />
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
