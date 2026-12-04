import {
  Award,
  CalendarCheck,
  ClipboardList,
  Handshake,
  Headset,
  LayoutDashboard,
  PiggyBank,
  UserSearch,
  Users,
  Wallet,
  type LucideIcon,
} from 'lucide-react'

export const contact = {
  hotline: '024 5678 0166',
  hotlineHref: 'tel:02456780166',
  email: 'admin@mphr.com.vn',
  offices: [
    {
      label: 'Hà Nội',
      address:
        'Tầng 10, tòa nhà Sudico, Đường Mễ Trì, Mỹ Đình 1, Quận Nam Từ Liêm, Hà Nội',
    },
    {
      label: 'TP. Hồ Chí Minh',
      address: '36-38A Trần Văn Dư, Tân Bình, TP. Hồ Chí Minh',
    },
  ],
}

export const socials = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com' },
  { label: 'Facebook', href: 'https://www.facebook.com' },
  { label: 'YouTube', href: 'https://www.youtube.com' },
]

export type Service = {
  icon: LucideIcon
  title: string
  description: string
  featured?: boolean
}

export const services: Service[] = [
  {
    icon: Users,
    title: 'Cho thuê lại lao động',
    description:
      'Cung cấp nhân sự trong nhiều ngành nghề, lĩnh vực với đa dạng trình độ, chịu trách nhiệm quản lý nhân sự về mọi mặt.',
  },
  {
    icon: Wallet,
    title: 'Quản lý nhân sự & quan hệ lao động',
    description:
      'Tối ưu quản trị hồ sơ, tiền lương và phúc lợi, bảo hiểm, thuế thu nhập cá nhân và quy trình tiếp nhận theo đúng quy định.',
  },
  {
    icon: UserSearch,
    title: 'Thuê ngoài quy trình tuyển dụng',
    description:
      'Đảm nhận toàn bộ quy trình từ lập kế hoạch, sàng lọc đến phỏng vấn, giúp doanh nghiệp tìm đúng nhân tài, tiết kiệm thời gian và chi phí.',
  },
  {
    icon: Handshake,
    title: 'Tư vấn giải pháp nhân sự',
    description:
      'Thiết kế kế hoạch tuyển dụng, định biên nhân sự, chuẩn hoá chế độ và chính sách nhân sự phù hợp từng giai đoạn phát triển.',
  },
  {
    icon: ClipboardList,
    title: 'Khảo sát & nghiên cứu thị trường',
    description:
      'Khảo sát khách hàng, định vị thương hiệu, thị phần, thị trường lao động và mức độ hài lòng của nhân viên.',
  },
  {
    icon: LayoutDashboard,
    title: 'Phần mềm quản trị nhân sự HRM360',
    description:
      'Tuỳ biến cao, tích hợp dễ dàng với hệ thống hiện có. Quản lý dữ liệu nhân sự toàn diện, bảo mật tối ưu và trực quan hoá số liệu.',
    featured: true,
  },
]

export type Reason = {
  icon: LucideIcon
  title: string
  description: string
}

export const reasons: Reason[] = [
  {
    icon: Award,
    title: 'Đội ngũ chuyên gia giàu kinh nghiệm',
    description:
      'Chuyên viên am hiểu thị trường lao động và đặc thù từng ngành nghề.',
  },
  {
    icon: PiggyBank,
    title: 'Tối ưu chi phí vận hành',
    description:
      'Giảm gánh nặng bộ máy hành chính, chuyển chi phí cố định thành linh hoạt.',
  },
  {
    icon: Headset,
    title: 'Tận tâm chăm sóc khách hàng',
    description:
      'Đầu mối hỗ trợ riêng, phản hồi nhanh trong suốt quá trình hợp tác.',
  },
  {
    icon: CalendarCheck,
    title: 'Tuân thủ thời hạn & pháp luật',
    description:
      'Quy trình minh bạch, đúng tiến độ và tuân thủ quy định lao động hiện hành.',
  },
]

export const clients = [
  'Vinbigdata',
  'VietinBank',
  'Mercedes-Benz',
  'Kärcher',
  'EVNICT',
  'Chợ Tốt',
]

export type Article = {
  category: string
  title: string
  excerpt: string
  image: string
  imageAlt: string
}

export const articles: Article[] = [
  {
    category: 'HRM360',
    title: 'HRM360 – Hệ thống quản trị nhân sự toàn diện',
    excerpt:
      'HRM360 là giải pháp quản trị nhân sự đột phá, phát triển bởi đội ngũ kỹ sư công nghệ thông tin của MPHR.',
    image: '/images/news-hrm360.png',
    imageAlt: 'Màn hình laptop hiển thị bảng điều khiển phần mềm HRM360',
  },
  {
    category: 'Kỹ năng',
    title: 'Câu hỏi phỏng vấn vị trí chăm sóc khách hàng và cách trả lời hiệu quả',
    excerpt:
      'Trong lĩnh vực dịch vụ, chăm sóc khách hàng đóng vai trò then chốt trong việc xây dựng trải nghiệm và duy trì sự hài lòng.',
    image: '/images/news-customer-service.png',
    imageAlt: 'Nhân viên chăm sóc khách hàng đeo tai nghe tại tổng đài',
  },
  {
    category: 'Quản trị',
    title: 'Kế hoạch nhân sự – Quy trình và cách thực hiện hiệu quả',
    excerpt:
      'Kế hoạch nhân sự không chỉ là một phần trong chiến lược phát triển mà còn là chìa khoá quyết định đến sự thành công.',
    image: '/images/news-planning.png',
    imageAlt: 'Quản lý sắp xếp sơ đồ tổ chức trên bàn làm việc',
  },
]

export const navItems = [
  {
    label: 'Giới thiệu',
    href: '#gioi-thieu',
    children: [
      { label: 'Về MPHR', href: '#gioi-thieu' },
      { label: 'Khách hàng', href: '#khach-hang' },
      { label: 'MP Group', href: '#gioi-thieu' },
    ],
  },
  {
    label: 'Dịch vụ',
    href: '#dich-vu',
    children: services.map((s) => ({ label: s.title, href: '#dich-vu' })),
  },
  { label: 'Tuyển dụng', href: '#tuyen-dung' },
  { label: 'Blog nhân sự', href: '#tin-tuc' },
  { label: 'Tin tức', href: '#tin-tuc' },
]
