import {
  Award,
  BadgeCheck,
  Building2,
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
  summary: string
  description: string
  href: string
  featured?: boolean
}

export const services: Service[] = [
  {
    icon: Wallet,
    title: 'Quản lý & chi hộ tiền lương',
    summary: 'Payroll, bảo hiểm, thuế TNCN trọn gói',
    description:
      'Tính và chi trả lương, quản lý hợp đồng lao động, bảo hiểm và thuế thu nhập cá nhân — nhanh chóng, chính xác, đúng quy định.',
    href: '/dich-vu/quan-ly-chi-ho-tien-luong',
  },
  {
    icon: Users,
    title: 'Cho thuê nhân lực',
    summary: 'Cung ứng nhân sự đa ngành, đa trình độ',
    description:
      'Cung cấp nhân sự trong nhiều ngành nghề, lĩnh vực với đa dạng trình độ, chịu trách nhiệm quản lý nhân sự về mọi mặt.',
    href: '/#dich-vu',
  },
  {
    icon: UserSearch,
    title: 'Tuyển dụng nhân sự',
    summary: 'Thuê ngoài trọn quy trình tuyển dụng',
    description:
      'Đảm nhận toàn bộ quy trình từ lập kế hoạch, sàng lọc đến phỏng vấn, giúp doanh nghiệp tìm đúng nhân tài, tiết kiệm thời gian và chi phí.',
    href: '/#dich-vu',
  },
  {
    icon: Handshake,
    title: 'Tư vấn giải pháp nhân sự',
    summary: 'Định biên, chính sách, kế hoạch nhân sự',
    description:
      'Thiết kế kế hoạch tuyển dụng, định biên nhân sự, chuẩn hoá chế độ và chính sách nhân sự phù hợp từng giai đoạn phát triển.',
    href: '/#dich-vu',
  },
  {
    icon: ClipboardList,
    title: 'Khảo sát & nghiên cứu thị trường',
    summary: 'Khách hàng, thương hiệu, thị trường lao động',
    description:
      'Khảo sát khách hàng, định vị thương hiệu, thị phần, thị trường lao động và mức độ hài lòng của nhân viên.',
    href: '/#dich-vu',
  },
  {
    icon: LayoutDashboard,
    title: 'Phần mềm quản trị nhân sự HRM360',
    summary: 'Nền tảng HRM tuỳ biến, bảo mật cao',
    description:
      'Tuỳ biến cao, tích hợp dễ dàng với hệ thống hiện có. Quản lý dữ liệu nhân sự toàn diện, bảo mật tối ưu và trực quan hoá số liệu.',
    href: '/#dich-vu',
    featured: true,
  },
]

export type MenuLink = {
  icon: LucideIcon
  label: string
  summary: string
  href: string
}

export const aboutMenu: MenuLink[] = [
  {
    icon: Building2,
    label: 'Giới thiệu về MPHR',
    summary: 'Thành viên MP Group, đối tác nhân sự toàn diện',
    href: '/#gioi-thieu',
  },
  {
    icon: BadgeCheck,
    label: 'Lý do chọn MPHR',
    summary: 'Chuyên gia giàu kinh nghiệm, tuân thủ pháp luật',
    href: '/#vi-sao-chon',
  },
  {
    icon: Handshake,
    label: 'Khách hàng & đối tác',
    summary: 'Các doanh nghiệp, tập đoàn tin tưởng đồng hành',
    href: '/#khach-hang',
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

export const serviceMenu: MenuLink[] = services.map((s) => ({
  icon: s.icon,
  label: s.title,
  summary: s.summary,
  href: s.href,
}))

export type NavItem = {
  label: string
  href: string
  menu?: 'about' | 'services'
}

export const navItems: NavItem[] = [
  { label: 'Giới thiệu', href: '/#gioi-thieu', menu: 'about' },
  { label: 'Dịch vụ', href: '/#dich-vu', menu: 'services' },
  { label: 'Tuyển dụng', href: '/#tuyen-dung' },
  { label: 'Blog nhân sự', href: '/#tin-tuc' },
  { label: 'Tin tức', href: '/#tin-tuc' },
]
