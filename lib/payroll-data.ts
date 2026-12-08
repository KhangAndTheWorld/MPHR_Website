import {
  Building2,
  Calculator,
  Clock,
  FileSignature,
  Globe2,
  HandCoins,
  Handshake,
  Lightbulb,
  Receipt,
  Rocket,
  ShieldCheck,
  ShieldPlus,
  Store,
  Target,
  type LucideIcon,
} from 'lucide-react'

export const payrollHero = {
  videoUrl: 'https://www.youtube.com/watch?v=BKpFORBzUFA',
}

export const payrollToc = [
  { id: 'goi-dich-vu', label: 'Các gói dịch vụ Payroll' },
  { id: 'gia-tri', label: 'Khách hàng nhận được gì?' },
  { id: 'doi-tuong', label: 'Doanh nghiệp nào nên sử dụng?' },
  { id: 'quy-trinh', label: 'Quy trình uỷ thác trả lương' },
  { id: 'bai-viet', label: 'Bài viết nên đọc' },
]

export type PayrollPackage = {
  icon: LucideIcon
  title: string
  description: string
  scope: string[]
}

export const payrollPackages: PayrollPackage[] = [
  {
    icon: FileSignature,
    title: 'Quản lý lao động',
    description: 'Hợp đồng lao động và chính sách nhân sự.',
    scope: ['Soạn thảo & quản lý HĐLĐ', 'Nội quy, chính sách nhân sự'],
  },
  {
    icon: Calculator,
    title: 'Quản lý lương',
    description: 'Tính toán và thanh toán lương, thưởng, phụ cấp.',
    scope: ['Bảng lương & phiếu lương', 'Chi lương qua ngân hàng'],
  },
  {
    icon: Receipt,
    title: 'Thuế thu nhập cá nhân',
    description: 'Hồ sơ, thủ tục, báo cáo và quyết toán thuế TNCN.',
    scope: ['Kê khai định kỳ', 'Quyết toán cuối năm'],
  },
  {
    icon: ShieldPlus,
    title: 'Quản lý bảo hiểm',
    description:
      'Kê khai tăng giảm, hồ sơ thanh toán, thủ tục hưởng bảo hiểm.',
    scope: ['Chốt, đóng, gộp sổ BHXH', 'Chế độ ốm đau, thai sản'],
  },
]

export type Benefit = {
  icon: LucideIcon
  title: string
  description: string
}

export const payrollBenefits: Benefit[] = [
  {
    icon: HandCoins,
    title: 'Tối ưu chi phí',
    description:
      'Mức phí hợp lý theo từng gói, được thiết kế linh hoạt dựa trên nhu cầu thực tế của doanh nghiệp.',
  },
  {
    icon: Clock,
    title: 'Tiết kiệm thời gian',
    description:
      'Giảm thiểu gánh nặng hành chính để đội ngũ có thêm thời gian tập trung vào hoạt động kinh doanh.',
  },
  {
    icon: ShieldCheck,
    title: 'Chính xác & bảo mật',
    description:
      'Xử lý nhanh chóng, chính xác, bảo mật thông tin và tuân thủ đầy đủ quy định pháp luật.',
  },
  {
    icon: Target,
    title: 'Tăng hiệu suất',
    description:
      'Quy trình chuẩn hoá giúp bộ máy nhân sự vận hành trơn tru, minh bạch và có thể mở rộng.',
  },
  {
    icon: Lightbulb,
    title: 'Tư vấn miễn phí',
    description:
      'Được tư vấn miễn phí các giải pháp liên quan đến tiền lương và nhân sự phù hợp.',
  },
  {
    icon: Handshake,
    title: 'Đồng hành xuyên suốt',
    description:
      'Đầu mối hỗ trợ riêng, đồng hành cùng khách hàng trong suốt quá trình thực hiện hợp đồng.',
  },
]

export type Audience = {
  icon: LucideIcon
  title: string
  description: string
}

export const payrollAudiences: Audience[] = [
  {
    icon: Rocket,
    title: 'Startup & doanh nghiệp mới',
    description: 'Chưa có nhiều kinh nghiệm trong quản lý nhân sự, tiền lương.',
  },
  {
    icon: Store,
    title: 'Doanh nghiệp SMEs',
    description: 'Không cần thiết duy trì một bộ phận quản lý nhân sự riêng.',
  },
  {
    icon: Building2,
    title: 'Doanh nghiệp quy mô lớn',
    description: 'Số lượng nhân sự lớn, cần chuẩn hoá và tự động hoá vận hành.',
  },
  {
    icon: Globe2,
    title: 'Doanh nghiệp FDI',
    description: 'Doanh nghiệp nước ngoài cần am hiểu luật lao động Việt Nam.',
  },
]

export type ProcessStep = {
  title: string
  description: string
}

export const payrollSteps: ProcessStep[] = [
  {
    title: 'Tiếp nhận yêu cầu',
    description: 'Khách hàng tìm hiểu dịch vụ của MPHR và gửi yêu cầu tư vấn.',
  },
  {
    title: 'Đề xuất phương án',
    description:
      'MPHR phản hồi trong 24 giờ, đồng thời thảo luận phương án chi tiết trong 2–3 ngày.',
  },
  {
    title: 'Ký kết hợp đồng',
    description: 'Hai bên ký hợp đồng dịch vụ và tiến hành bảo lãnh thực hiện hợp đồng.',
  },
  {
    title: 'Kích hoạt dịch vụ',
    description: 'Bàn giao dữ liệu, thiết lập đầu mối và bắt đầu thực hiện hợp đồng.',
  },
  {
    title: 'Hoàn thiện hồ sơ nhân sự',
    description:
      'Hoàn thiện hồ sơ nhân sự, ký HĐLĐ và hoàn tất đăng ký, kê khai bảo hiểm.',
  },
  {
    title: 'Đối soát & thanh toán',
    description: 'Khách hàng đối soát số liệu và thanh toán phí dịch vụ hằng tháng.',
  },
]

export type CycleMilestone = {
  start: number
  end: number
  title: string
  description: string
}

export const monthlyCycle: CycleMilestone[] = [
  {
    start: 1,
    end: 2,
    title: 'Chấm công & KPI',
    description: 'Hoàn thiện bảng chấm công và báo cáo KPI.',
  },
  {
    start: 3,
    end: 5,
    title: 'Bảng lương & đối chiếu',
    description:
      'Hoàn thiện bảng lương, chính sách và xác nhận số liệu với khách hàng.',
  },
  {
    start: 9,
    end: 10,
    title: 'Chi lương & chính sách',
    description:
      'Chi lương, cấp phiếu lương, thủ tục thai sản, ốm đau, nộp các khoản trích từ lương.',
  },
]

export const relatedArticles = [
  'Dịch vụ tính lương, quản lý lương trọn gói, chuyên nghiệp',
  'Cách tính lương tháng 13 đầy đủ nhất cho người lao động',
  'Lương Gross & Net là gì? Cách tính lương Gross sang Net chuẩn',
  'Hệ số lương cơ bản là gì? Cách tính lương theo hệ số',
  'Lương khoán là gì? Giải đáp đầy đủ về lương khoán cho người lao động',
]
