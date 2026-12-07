import { recruitmentSteps } from '@/lib/site-data'
import { ServiceTimeline } from './service-timeline'

export function RecruitmentProcess() {
  return (
    <ServiceTimeline
      id="quy-trinh"
      titleId="recruitment-process-title"
      eyebrow="Quy trình triển khai"
      title="Quy trình cung ứng dịch vụ tuyển dụng 9 bước tại MPHR"
      description="Minh bạch từ khâu tiếp nhận yêu cầu, báo giá trong 24 giờ, bàn giao hồ sơ trong 7–21 ngày đến bảo hành ứng viên sau nhận việc."
      steps={recruitmentSteps}
    />
  )
}
