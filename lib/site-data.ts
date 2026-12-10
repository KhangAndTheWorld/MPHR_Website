import {
  Award,
  BadgeCheck,
  BarChart3,
  Briefcase,
  Building2,
  CalendarCheck,
  CalendarClock,
  ClipboardList,
  Clock,
  Code2,
  Compass,
  DollarSign,
  Eye,
  FileCheck2,
  FileText,
  Globe,
  Handshake,
  Headset,
  Laptop,
  Layers,
  LayoutDashboard,
  Lock,
  MapPin,
  MessageSquare,
  PhoneCall,
  PiggyBank,
  Scale,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Smile,
  Sparkles,
  Target,
  TrendingUp,
  UserCheck,
  UserCog,
  UserSearch,
  Users,
  Wallet,
  Zap,
  type LucideIcon,
} from 'lucide-react'

export const contact = {
  hotline: '024 5678 0166',
  hotlineHref: 'tel:02456780166',
  zaloHref: 'https://zalo.me/0702228565',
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
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/mphrvienam/' },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=61570820992619',
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/channel/UCXpnGFZHSN7mkL3G47Idstg',
  },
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
    href: '/dich-vu/cho-thue-nhan-luc',
  },
  {
    icon: UserSearch,
    title: 'Tuyển dụng nhân sự',
    summary: 'Thuê ngoài trọn quy trình tuyển dụng',
    description:
      'Đảm nhận toàn bộ quy trình từ lập kế hoạch, sàng lọc đến phỏng vấn, giúp doanh nghiệp tìm đúng nhân tài, tiết kiệm thời gian và chi phí.',
    href: '/dich-vu/tuyen-dung-nhan-su',
  },
  {
    icon: Handshake,
    title: 'Tư vấn giải pháp nhân sự',
    summary: 'Định biên, chính sách, kế hoạch nhân sự',
    description:
      'Thiết kế kế hoạch tuyển dụng, định biên nhân sự, chuẩn hoá chế độ và chính sách nhân sự phù hợp từng giai đoạn phát triển.',
    href: '/dich-vu/tu-van-giai-phap-nhan-su',
  },
  {
    icon: ClipboardList,
    title: 'Khảo sát & nghiên cứu thị trường',
    summary: 'Khách hàng, thương hiệu, thị trường lao động',
    description:
      'Khảo sát khách hàng, định vị thương hiệu, thị phần, thị trường lao động và mức độ hài lòng của nhân viên.',
    href: '/dich-vu/khao-sat-nghien-cuu-thi-truong',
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

export type SidebarServiceLink = {
  label: string
  href: string
}

export const sidebarServices: SidebarServiceLink[] = services
  .filter((s) => !s.featured)
  .map((s) => ({ label: s.title, href: s.href }))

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
    href: '/gioi-thieu',
  },
  {
    icon: BadgeCheck,
    label: 'Lý do chọn MPHR',
    summary: 'Chuyên gia giàu kinh nghiệm, tuân thủ pháp luật',
    href: '/ly-do-chon-mphr',
  },
  {
    icon: Handshake,
    label: 'Khách hàng & đối tác',
    summary: 'Các doanh nghiệp, tập đoàn tin tưởng đồng hành',
    href: '/khach-hang',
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

export type PartnerLogo = {
  name: string
  src: string
}

export const partnerLogosTop: PartnerLogo[] = [
  { name: 'Vinbigdata', src: '/images/partner_logos/logo-vinbigdata.png' },
  { name: 'VietinBank', src: '/images/partner_logos/Logo-VietinBank-CTG-Te.png' },
  {
    name: 'Mercedes-Benz',
    src: '/images/partner_logos/Mercedes-Benz_Logo_2010.svg.png',
  },
  { name: 'Kärcher', src: '/images/partner_logos/Karcher-Logo.png' },
  { name: 'EVN', src: '/images/partner_logos/evn.png' },
  { name: 'Chợ Tốt', src: '/images/partner_logos/chotot.png' },
  { name: 'TPBank', src: '/images/partner_logos/TPBank.png' },
  { name: 'Ford', src: '/images/partner_logos/ford.png' },
]

export const partnerLogosBottom: PartnerLogo[] = [
  { name: 'Toyota', src: '/images/partner_logos/toyota.png' },
  { name: 'Daikin', src: '/images/partner_logos/Daikin.png' },
  { name: 'Acecook', src: '/images/partner_logos/Logo-AceCook-VN.png' },
  { name: 'Woori Bank', src: '/images/partner_logos/wooribank.png' },
  { name: 'Be', src: '/images/partner_logos/be.png' },
  { name: 'FSI', src: '/images/partner_logos/FSI.png' },
  { name: 'JACCS', src: '/images/partner_logos/jaccs.png' },
  { name: 'EVNICT', src: '/images/partner_logos/EVN (1).png' },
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
  { label: 'Giới thiệu', href: '/gioi-thieu', menu: 'about' },
  { label: 'Dịch vụ', href: '/#dich-vu', menu: 'services' },
  { label: 'Tuyển dụng', href: '/tuyen-dung' },
  { label: 'Blog nhân sự', href: '/blog-nhan-su' },
  { label: 'Tin tức', href: '/tin-tuc' },
]

export type TocItem = {
  id: string
  label: string
}

export type StaffingPackage = {
  icon: LucideIcon
  title: string
  description: string
  scope: string[]
}

export type StaffingAdvantage = {
  icon: LucideIcon
  title: string
  description: string
}

export type StaffingRole = {
  icon: LucideIcon
  title: string
  summary: string
  requirements: string[]
}

export type StaffingParty = {
  role: string
  title: string
  description: string
}

export const staffingToc: TocItem[] = [
  { id: 'ly-do-su-dung', label: 'Khi nào cần thuê ngoài?' },
  { id: 'loai-hinh-dich-vu', label: 'Các loại hình cho thuê nhân lực' },
  { id: 'loi-the', label: 'Lợi thế của MPHR' },
  { id: 'vi-tri-cung-ung', label: 'Vị trí đang cung ứng' },
  { id: 'cam-ket', label: 'Cam kết & hồ sơ mẫu' },
]

export const staffingHero = {
  breadcrumbLabel: 'Cho thuê nhân lực',
  eyebrow: 'Staffing & Labor Outsourcing',
  title: 'Cho thuê nhân lực đa ngành, linh hoạt theo quy mô doanh nghiệp',
  description:
    'Theo báo cáo của Deloitte, khoảng 80% doanh nghiệp trong nước và quốc tế đang hợp tác với các đơn vị cung ứng nhân lực thuê ngoài. MPHR đảm nhận trọn gói từ tuyển dụng, ký hợp đồng đến quản lý vận hành — đảm bảo đúng tiến độ, tối ưu chi phí và minh bạch pháp lý.',
  assurances: [
    'Phản hồi trong 24 giờ',
    'Tuân thủ pháp luật lao động',
    'Cam kết thời hạn & chi phí minh bạch',
  ],
  image: '/images/hero.png',
  imageAlt:
    'Đội ngũ chuyên viên nhân sự MPHR trao đổi kế hoạch cung ứng nguồn nhân lực cho doanh nghiệp',
  videoUrl: 'https://www.youtube.com/watch?v=jxZpOp0Owfw',
  badgeValue: '80%',
  badgeUnit: 'Deloitte',
  badgeEyebrow: 'Xu hướng toàn cầu',
  badgeTitle: 'Doanh nghiệp dùng thuê ngoài nhân lực',
}

export const staffingReasons: string[] = [
  'Bổ sung hoặc thay thế nhân sự kịp thời khi thiếu hụt tạm thời hoặc vắng mặt dài hạn, nâng cao tính linh hoạt cho bộ máy.',
  'Tiết kiệm thời gian và chi phí gián tiếp cho các đầu việc hành chính lặp lại, tập trung nguồn lực vào nhiệm vụ cốt lõi.',
  'Thực thi chế độ chính sách rõ ràng, bảo mật thông tin thu nhập nội bộ và loại bỏ yếu tố cảm tính trong quản trị.',
  'Đáp ứng nhanh quy mô và yêu cầu phức tạp trong giai đoạn cao điểm mà không lãng phí định biên cố định cả năm.',
  'Giảm áp lực cập nhật thường xuyên quy định pháp luật lao động, thuế, bảo hiểm và kinh nghiệm xử lý thực tế đa ngành.',
  'Hạn chế rủi ro xử phạt, tranh chấp pháp lý hoặc gián đoạn vận hành khi có biến động nhân sự diện rộng.',
  'Giải phóng nhân sự nội bộ khỏi công việc lặp lại đơn điệu, phát huy tối đa năng lực sáng tạo và sáng kiến chuyên môn.',
]

export const staffingModel: {
  eyebrow: string
  title: string
  description: string
  parties: StaffingParty[]
} = {
  eyebrow: 'Cơ chế vận hành',
  title: 'Mô hình cho thuê lại lao động 3 bên minh bạch',
  description:
    'Doanh nghiệp uỷ thác cho MPHR tuyển dụng và quản lý hành chính nhân sự. Nhân sự ký hợp đồng dưới pháp nhân MPHR nhưng làm việc trực tiếp và thụ hưởng chế độ đãi ngộ tương đương nhân sự tại doanh nghiệp.',
  parties: [
    {
      role: 'Bên A · Doanh nghiệp',
      title: 'Điều hành chuyên môn & đãi ngộ',
      description:
        'Giao đầu việc, đánh giá hiệu suất hằng ngày và áp dụng cơ chế phúc lợi, môi trường làm việc chuẩn của doanh nghiệp.',
    },
    {
      role: 'Bên B · MPHR',
      title: 'Tuyển dụng & quản lý pháp lý',
      description:
        'Chịu trách nhiệm tuyển chọn, ký HĐLĐ, quản trị hồ sơ, chi trả lương, BHXH/BHYT, thuế TNCN và tuân thủ pháp luật.',
    },
    {
      role: 'Nhân sự cung ứng',
      title: 'Đồng hành trực tiếp tại đơn vị',
      description:
        'Đáp ứng đúng tiêu chuẩn chuyên môn, bắt nhịp nhanh với quy trình và được bảo đảm đầy đủ quyền lợi người lao động.',
    },
  ],
}

export const staffingPackages: StaffingPackage[] = [
  {
    icon: Layers,
    title: 'Cho thuê lao động phổ thông',
    description:
      'Đáp ứng kịp thời lực lượng lao động quy mô lớn khi mở rộng sản xuất hoặc cao điểm lễ, cuối năm — tránh dư thừa biên chế khi qua mùa vụ.',
    scope: [
      'Cung ứng số lượng lớn nhanh chóng',
      'Đào tạo quy trình & tác phong bài bản',
    ],
  },
  {
    icon: CalendarClock,
    title: 'Cho thuê lao động thời vụ',
    description:
      'Bổ sung nhân sự theo chiến dịch hoặc khoảng thời gian cố định; MPHR đảm nhận trọn quy trình tuyển dụng và quản lý từ A đến Z.',
    scope: [
      'Không phát sinh gánh nặng tuyển mới liên tục',
      'Quản lý vận hành & chấm công trọn gói',
    ],
  },
  {
    icon: Clock,
    title: 'Cho thuê lao động ngắn & dài hạn',
    description:
      'Thời hạn hợp đồng linh hoạt từ dưới 1 năm đến 1–20 năm, thiết kế giải pháp may đo từ lao động phổ thông đến chuyên môn cao.',
    scope: [
      'Ngắn hạn (< 1 năm) & dài hạn (1–20 năm)',
      'Giải pháp linh hoạt theo kế hoạch nhân sự',
    ],
  },
  {
    icon: UserCog,
    title: 'Nhân sự quản lý, vận hành & giám sát',
    description:
      'Săn đón và cung ứng đội ngũ quản lý, điều hành, kiểm soát và giám sát tinh hoa qua mạng lưới headhunter chuyên sâu của MPHR.',
    scope: [
      'Tiếp cận ứng viên cấp cao ngoài thị trường mở',
      'Rút ngắn thời gian tuyển dụng & tối ưu chi phí',
    ],
  },
]

export const staffingAdvantages: StaffingAdvantage[] = [
  {
    icon: TrendingUp,
    title: 'Chuyên môn hoá, tăng năng suất',
    description:
      'Chuyển giao nghiệp vụ quản trị nhân sự, bảng lương và chính sách sang đội ngũ chuyên môn MPHR để nhân sự nội bộ tập trung tạo giá trị.',
  },
  {
    icon: ShieldCheck,
    title: 'Giảm thiểu rủi ro pháp lý',
    description:
      'Hạn chế rủi ro tuyển sai người, quá tải đội ngũ; kiểm soát chặt thoả ước lao động, tranh chấp và quy định thuế hiện hành.',
  },
  {
    icon: Clock,
    title: 'Tiết kiệm thời gian tuyển dụng',
    description:
      'Rút ngắn đáng kể thời gian tìm kiếm, sàng lọc và xử lý thủ tục hành chính; nhân sự thuê ngoài sẵn sàng làm việc hiệu suất cao.',
  },
  {
    icon: PiggyBank,
    title: 'Tối ưu chi phí vận hành',
    description:
      'Chi phí dịch vụ tối ưu hơn tự duy trì bộ máy cố định khi giảm thiểu các khoản đào tạo, phúc lợi, thuế TNCN, BHXH/BHYT và chi phí quản lý.',
  },
  {
    icon: Target,
    title: 'Tập trung giá trị cốt lõi',
    description:
      'Thuê ngoài các đầu việc hỗ trợ hoặc dự án ngắn hạn giúp doanh nghiệp dồn vốn và nhân lực cho hoạt động tạo doanh thu chủ lực.',
  },
  {
    icon: Building2,
    title: 'Kinh nghiệm đa ngành, đa quy mô',
    description:
      'Đã đồng hành cùng hàng nghìn khách hàng SME và tập đoàn trong và ngoài nước với cam kết tiến độ và chi phí minh bạch.',
  },
]

export const staffingRoles: StaffingRole[] = [
  {
    icon: Headset,
    title: 'Chăm sóc khách hàng – Telesales',
    summary: 'Đội ngũ tương tác khách hàng chuẩn mực, giàu kỹ năng xử lý tình huống.',
    requirements: [
      'Giọng nói chuẩn, phát âm rõ ràng, chất giọng dễ nghe',
      'Đào tạo bài bản nghiệp vụ CSKH và Telesales',
      'Kiểm soát cảm xúc tốt khi tiếp nhận phản hồi',
      'Kỹ năng xử lý vấn đề, chốt đơn và bảo mật thông tin',
    ],
  },
  {
    icon: Code2,
    title: 'Lập trình viên & Nhân sự CNTT',
    summary: 'Đáp ứng đa dạng tác vụ phát triển và vận hành hệ thống công nghệ.',
    requirements: [
      'Tư duy phân tích và giải quyết vấn đề kỹ thuật linh hoạt',
      'Phối hợp teamwork nhịp nhàng hoặc làm việc độc lập',
      'Thành thạo hệ thống máy tính và cơ sở dữ liệu',
      'Bắt nhịp nhanh với quy trình công nghệ của doanh nghiệp',
    ],
  },
  {
    icon: Briefcase,
    title: 'Nhân viên kinh doanh (Sales)',
    summary: 'Nhiệt huyết, tận tâm, đại diện hình ảnh chuyên nghiệp trước khách hàng.',
    requirements: [
      'Trang bị đầy đủ kỹ năng giao tiếp, xử lý tình huống và đàm phán',
      'Kỹ năng tìm kiếm và thuyết phục khách hàng tiềm năng',
      'Trình độ nghiệp vụ vững vàng và kinh nghiệm thực chiến',
      'Luôn lắng nghe, thấu hiểu và đồng hành cùng khách hàng',
    ],
  },
  {
    icon: UserCheck,
    title: 'Lễ tân – Hành chính văn phòng',
    summary: 'Tác phong chuẩn chỉnh, bảo đảm vận hành văn phòng và đối ngoại trơn tru.',
    requirements: [
      'Ngoại ngữ giao tiếp Anh – Việt trở lên',
      'Tốt nghiệp Trung cấp / Cao đẳng / Đại học',
      'Ngoại hình ưa nhìn, tác phong và chiều cao đạt chuẩn',
      'Kỹ năng xử lý tình huống và giao tiếp linh hoạt',
    ],
  },
]

export const staffingCommitment = {
  eyebrow: 'Đơn vị cung ứng hàng đầu',
  title: 'MPHR — Đối tác cho thuê nhân lực tin cậy tại Việt Nam',
  description:
    'Với mạng lưới quan hệ rộng lớn và kinh nghiệm hợp tác cùng hàng ngàn doanh nghiệp trong và ngoài nước, MPHR giúp giảm nhẹ gánh nặng quản trị nhân sự vô hình — cam kết đúng thời hạn, chi phí tối ưu và pháp lý minh bạch.',
  resourceTitle: 'Mẫu hợp đồng cho thuê lại lao động & tư vấn gói dịch vụ',
  resourceDescription:
    'Chưa chắc mô hình hay gói nhân sự nào phù hợp nhất? Liên hệ để nhận bộ mẫu hợp đồng chuẩn pháp lý và được chuyên gia MPHR tư vấn 24/7.',
  resourceCta: 'Nhận mẫu hợp đồng & tư vấn',
}

export type RecruitmentStep = {
  title: string
  description: string
  badge?: string
}

export const recruitmentToc: TocItem[] = [
  { id: 'tai-sao-chon', label: 'Tại sao chọn MPHR?' },
  { id: 'thach-thuc', label: 'Khó khăn khi tự tuyển dụng' },
  { id: 'goi-dich-vu', label: 'Các dịch vụ tuyển dụng' },
  { id: 'quy-trinh', label: 'Quy trình cung ứng 9 bước' },
  { id: 'cam-ket', label: 'Tuyển dụng nhân sự cấp cao' },
]

export const recruitmentHero = {
  breadcrumbLabel: 'Tuyển dụng nhân sự',
  eyebrow: 'Recruitment Outsourcing',
  title: 'Tuyển dụng nhân sự trọn gói, chuẩn xác theo nhu cầu doanh nghiệp',
  description:
    'Kế thừa 19 năm kinh nghiệm BPO từ MP Telecom cùng kho dữ liệu ứng viên đa ngành, MPHR đảm nhận trọn quy trình tuyển dụng từ phổ thông đến quản lý cấp cao — giúp doanh nghiệp tiết kiệm chi phí, rút ngắn thời gian và nâng cao chất lượng đầu vào.',
  assurances: [
    'Phản hồi phương án trong 24 giờ',
    'Gửi hồ sơ đạt chuẩn trong 7–21 ngày',
    'Bảo mật thông tin & bảo hành ứng viên',
  ],
  image: '/images/careers.png',
  imageAlt:
    'Chuyên viên tuyển dụng MPHR trao đổi và đón tiếp ứng viên tại văn phòng',
  videoUrl: 'https://www.youtube.com/watch?v=G3gVymoz2MI',
  badgeValue: '19+ năm',
  badgeUnit: 'BPO',
  badgeEyebrow: 'Tiền thân MP Telecom',
  badgeTitle: 'Kho dữ liệu ứng viên đa ngành',
}

export const recruitmentAdvantages: StaffingAdvantage[] = [
  {
    icon: Zap,
    title: 'Tiếp cận ứng viên nhanh & chuẩn xác',
    description:
      'Phân tích yêu cầu, tìm kiếm và thực hiện phỏng vấn sơ bộ để chọn lọc kỹ lưỡng trước khi bàn giao hồ sơ chất lượng cho doanh nghiệp.',
  },
  {
    icon: PiggyBank,
    title: 'Tiết kiệm chi phí, thời gian & nguồn lực',
    description:
      'Thay thế chi phí đăng tin dàn trải và gánh nặng sàng lọc; MPHR tối ưu ngân sách tuyển dụng ngay cả với chiến dịch số lượng lớn.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Đáp ứng mọi yêu cầu tuyển dụng đặc thù',
    description:
      'Giải pháp tuyển dụng được thiết kế riêng theo ngành nghề, văn hoá tổ chức và tiêu chí khắt khe của từng khách hàng.',
  },
  {
    icon: Award,
    title: 'Quy trình chuyên nghiệp, chọn lọc nghiêm ngặt',
    description:
      'Quy trình đánh giá nhiều lớp giúp đảm bảo các ứng viên bước vào vòng phỏng vấn cuối là những nhân sự phù hợp nhất.',
  },
  {
    icon: Lock,
    title: 'Cam kết bảo mật thông tin tuyệt đối',
    description:
      'Bảo mật nghiêm ngặt mọi thông tin doanh nghiệp, vị trí tuyển dụng chiến lược và dữ liệu ứng viên cả online lẫn offline.',
  },
  {
    icon: Building2,
    title: 'Phủ rộng đa ngành trên toàn quốc',
    description:
      'Nguồn ứng viên phong phú trong các lĩnh vực Sản xuất, Bán lẻ, Dịch vụ, Tài chính, Công nghệ thông tin, Làm đẹp...',
  },
]

export const recruitmentChallenges: string[] = [
  'Tốn kém thời gian đăng tuyển, tìm kiếm và sàng lọc hồ sơ ứng viên trên nhiều kênh khác nhau.',
  'Quá tải khi quản lý thông tin, phản hồi và sắp xếp lịch phỏng vấn với số lượng ứng tuyển lớn.',
  'Chi phí đăng tin tuyển dụng cao nhưng chất lượng ứng viên thực tế chưa đáp ứng kỳ vọng.',
  'Bỏ lỡ ứng viên tài năng do thương hiệu tuyển dụng của doanh nghiệp chưa đủ sức thu hút.',
  'Khó cân đối giữa ngân sách tuyển dụng cố định và nhu cầu mở rộng nhân sự theo từng giai đoạn.',
]

export const recruitmentOverviewNote = {
  eyebrow: 'Bài toán tuyển dụng',
  title: 'Cân bằng Chất lượng — Chi phí — Thời gian cùng dịch vụ Recruitment Outsourcing',
  description:
    'Từ lao động phổ thông đến vị trí quản lý cấp cao, thuê ngoài tuyển dụng giúp doanh nghiệp giải quyết triệt để điểm nghẽn nguồn lực mà vẫn giữ vững mục tiêu tăng trưởng dài hạn.',
  metrics: [
    { value: '24 giờ', label: 'Phản hồi & đề xuất phương án' },
    { value: '7–21 ngày', label: 'Bàn giao hồ sơ ứng viên phù hợp' },
    { value: '50% sau bảo hành', label: 'Thanh toán phần còn lại sau bảo hành' },
  ],
}

export const recruitmentPackages: StaffingPackage[] = [
  {
    icon: Users,
    title: 'Tuyển dụng lao động phổ thông',
    description:
      'Cung ứng nhân sự phổ thông đa ngành như CSKH, lao động thủ công, dệt may, sản xuất công nghiệp từ kho dữ liệu ứng viên quy mô lớn.',
    scope: [
      'Đáp ứng tuyển dụng số lượng lớn',
      'Sàng lọc nhanh theo yêu cầu từng nhà máy, điểm bán',
    ],
  },
  {
    icon: UserSearch,
    title: 'Tuyển dụng nhân sự trung & cao cấp',
    description:
      'Tìm kiếm chuyên viên, quản lý, giám sát và giám đốc trong các ngành Nhân sự, Truyền thông, Viễn thông, Công nghiệp, Tài chính – Kế toán, Công nghệ...',
    scope: [
      'Chiến lược thu hút nhân tài có chọn lọc',
      'Đáp ứng mục tiêu ngắn hạn & dài hạn',
    ],
  },
  {
    icon: Globe,
    title: 'Tuyển dụng trực tuyến (VNjobs.vn)',
    description:
      'Hệ thống cổng thông tin việc làm VNjobs.vn do MPHR phát triển và vận hành, kết nối trực tiếp nhà tuyển dụng với hàng nghìn ứng viên tiềm năng.',
    scope: [
      'Kết nối nhà tuyển dụng & ứng viên minh bạch',
      'Mở rộng độ phủ thương hiệu tuyển dụng',
    ],
  },
  {
    icon: FileCheck2,
    title: 'Thuê ngoài quy trình tuyển dụng (RPO)',
    description:
      'Đảm nhận toàn bộ quy trình tuyển dụng và quản lý từ đầu đến cuối với chi phí hợp lý, đúng tiến độ cam kết và thiết kế linh hoạt theo doanh nghiệp.',
    scope: [
      'Vận hành trọn gói từ đăng tuyển đến onboarding',
      'Tuân thủ pháp luật & cam kết SLA rõ ràng',
    ],
  },
]

export const recruitmentSteps: RecruitmentStep[] = [
  {
    title: 'Tiếp nhận yêu cầu tuyển dụng',
    description:
      'Ghi nhận nhu cầu tuyển dụng chính thức từ doanh nghiệp và các đầu mối phụ trách.',
  },
  {
    title: 'Phân tích chân dung vị trí',
    description:
      'Làm rõ chức danh, số lượng, yêu cầu chuyên môn, thời hạn tuyển và chế độ phúc lợi đi kèm.',
  },
  {
    title: 'Đề xuất phương án & chi phí',
    badge: 'Trong 24 giờ',
    description:
      'MPHR phản hồi trong vòng 24 giờ và trao đổi trực tiếp với khách hàng về phương án triển khai, bảng giá dịch vụ.',
  },
  {
    title: 'Báo giá, ký hợp đồng & đặt cọc',
    description:
      'Thống nhất báo giá dịch vụ tuyển dụng nhân sự, ký kết hợp đồng và thực hiện đặt cọc triển khai.',
  },
  {
    title: 'Tìm kiếm & phỏng vấn sơ bộ',
    description:
      'Khai thác kho dữ liệu, săn tìm ứng viên đa kênh và phỏng vấn đánh giá sơ bộ theo tiêu chuẩn của khách hàng.',
  },
  {
    title: 'Gửi hồ sơ ứng viên phù hợp',
    badge: '7–21 ngày',
    description:
      'Bàn giao danh sách hồ sơ ứng viên đã qua chọn lọc trong 7–21 ngày tuỳ theo độ phức tạp của vị trí.',
  },
  {
    title: 'Phỏng vấn cùng doanh nghiệp',
    description:
      'Điều phối lịch phỏng vấn, hỗ trợ đánh giá chuyên môn và đồng hành cùng doanh nghiệp trong các vòng tuyển chọn.',
  },
  {
    title: 'Gửi thư mời & nhận việc',
    description:
      'Doanh nghiệp gửi thư mời nhận việc (Offer Letter) tới ứng viên trúng tuyển để bắt đầu giai đoạn thử việc.',
  },
  {
    title: 'Bảo hành ứng viên & tất toán',
    badge: 'Thanh toán 50% còn lại',
    description:
      'Xác nhận hoàn thành, chăm sóc khách hàng, thực hiện chính sách bảo hành ứng viên và thanh toán 50% giá trị còn lại sau khi kết thúc bảo hành.',
  },
]

export const recruitmentCommitment = {
  eyebrow: 'Nhân sự chủ chốt',
  title: 'MPHR — Dịch vụ tuyển dụng nhân sự cao cấp uy tín & chất lượng',
  description:
    'Với cơ sở dữ liệu chuyên sâu cùng mạng lưới quan hệ rộng khắp trong ngành, MPHR nhanh chóng xây dựng danh sách ứng viên chủ chốt và thuyết phục nhân sự cấp cao gia nhập đội ngũ của bạn.',
  resourceTitle: 'Tư vấn chiến lược tuyển dụng tại Hà Nội & toàn quốc',
  resourceDescription:
    'Cần tuyển gấp vị trí phổ thông số lượng lớn hay nhân sự quản lý cấp cao? Liên hệ để nhận tư vấn giải pháp và bảng giá dịch vụ tuyển dụng trọn gói từ MPHR.',
  resourceCta: 'Nhận tư vấn tuyển dụng',
}

export const consultingToc: TocItem[] = [
  { id: 'ly-do-chon', label: 'Lý do chọn MPHR' },
  { id: 'giai-phap', label: 'Các giải pháp tư vấn' },
  { id: 'loi-ich', label: 'Lợi ích cho doanh nghiệp' },
  { id: 'quy-trinh', label: 'Quy trình tư vấn 6 bước' },
  { id: 'cam-ket', label: 'Đặt lịch tư vấn chuyên gia' },
]

export const consultingHero = {
  breadcrumbLabel: 'Tư vấn giải pháp nhân sự',
  eyebrow: 'HR Advisory & Solutions',
  title: 'Tư vấn giải pháp nhân sự đồng bộ, may đo theo từng doanh nghiệp',
  description:
    'Nhân sự là yếu tố cốt lõi quyết định hiệu quả thực thi chiến lược kinh doanh. MPHR đồng hành cùng start-up, doanh nghiệp SME và tập đoàn lớn giải quyết tận gốc các bài toán tổ chức — minh bạch, tuân thủ pháp luật và tối ưu thời hạn.',
  assurances: [
    'Chuyên gia nhân sự giàu kinh nghiệm',
    'Tuân thủ pháp luật & cam kết tiến độ',
    'Hỗ trợ cả sau khi kết thúc hợp đồng',
  ],
  image: '/images/news-planning.png',
  imageAlt:
    'Đội ngũ chuyên gia tư vấn giải pháp nhân sự MPHR xây dựng sơ đồ tổ chức và hoạch định nguồn lực',
  videoUrl: 'https://www.youtube.com/watch?v=XoDY70PnLZU',
  badgeValue: '24/7',
  badgeUnit: 'Hỗ trợ',
  badgeEyebrow: 'Đồng hành hậu dự án',
  badgeTitle: 'Giải pháp may đo thực tiễn',
}

export const consultingReasons: string[] = [
  'Đội ngũ chuyên gia nhân sự giàu kinh nghiệm thực chiến, cam kết hoàn thành đúng thời hạn và đạt hiệu quả tối đa.',
  'Bề dày kinh nghiệm hợp tác đa ngành, từ các tập đoàn quy mô lớn đến doanh nghiệp SME và start-up.',
  'Thiết kế giải pháp may đo theo nhu cầu riêng dựa trên sự am hiểu sâu sắc thị trường lao động Việt Nam.',
  'Tận tâm đồng hành xuyên suốt từ bước khảo sát đến khi nghiệm thu, giúp doanh nghiệp an tâm giao phó.',
  'Tiếp tục hỗ trợ và giải đáp vướng mắc cho khách hàng ngay cả sau khi dự án và hợp đồng đã kết thúc.',
]

export const consultingOverviewNote = {
  eyebrow: 'Tổng quan dịch vụ',
  title: 'Tháo gỡ vướng mắc nhân sự đúng chi phí, đúng thời điểm',
  description:
    'Khi doanh nghiệp chưa đủ nguồn lực hoặc kinh nghiệm nội bộ để xử lý các vấn đề tổ chức, thuê ngoài chuyên gia tư vấn nhân sự là giải pháp cấp thiết để ngăn ngừa hệ luỵ vận hành lâu dài.',
  pillars: [
    {
      label: 'Start-up & SMEs',
      description:
        'Chưa có đội ngũ quản trị nhân sự chuyên sâu, cần chuẩn hoá quy trình bài bản ngay từ đầu.',
    },
    {
      label: 'Tập đoàn quy mô lớn',
      description:
        'Cần tối ưu định biên, chính sách và tiêu chuẩn đánh giá cho lực lượng nhân sự đông đảo.',
    },
    {
      label: 'Doanh nghiệp FDI',
      description:
        'Cần hỗ trợ pháp lý văn phòng đại diện, nhân sự nước ngoài và tuân thủ luật lao động Việt Nam.',
    },
  ],
}

export const consultingPackages: StaffingPackage[] = [
  {
    icon: Compass,
    title: 'Kế hoạch tuyển dụng & định biên nhân sự',
    description:
      'Theo dõi thực trạng nguồn lực, lập kế hoạch định biên và tư vấn chiến lược tuyển dụng đa kênh để giữ chân đúng nhân tài.',
    scope: [
      'Hoạch định định biên & ngân sách nhân sự',
      'Thiết lập lộ trình & tối ưu tuyển dụng đa kênh',
    ],
  },
  {
    icon: FileText,
    title: 'Chuẩn hoá chế độ chính sách & đánh giá',
    description:
      'Xây dựng hệ thống chính sách đãi ngộ và tiêu chuẩn đánh giá minh bạch, khắc phục tình trạng thiếu quy chuẩn gây giảm năng suất.',
    scope: [
      'Chuẩn hoá quy chế, chính sách đãi ngộ',
      'Thiết lập tiêu chuẩn đánh giá hiệu suất',
    ],
  },
  {
    icon: Scale,
    title: 'Pháp lý lao động, bảo hiểm & thuế khoá',
    description:
      'Tổng hợp và tư vấn áp dụng quy định luật lao động mới nhất; đồng hành triển khai chế độ bảo hiểm và báo cáo thuế minh bạch.',
    scope: [
      'Cập nhật điều khoản luật lao động hiện hành',
      'Thực hiện bảo hiểm & báo cáo thuế rõ ràng',
    ],
  },
  {
    icon: Globe,
    title: 'Pháp lý văn phòng đại diện & nhân sự nước ngoài',
    description:
      'Hỗ trợ doanh nghiệp nước ngoài trọn quy trình mở văn phòng đại diện tại Việt Nam, tuyển dụng và quản lý nhân sự quốc tế.',
    scope: [
      'Hồ sơ, thủ tục chứng nhận văn phòng đại diện',
      'Tuyển dụng & quản lý nhân sự người nước ngoài',
    ],
  },
]

export const consultingBenefits: StaffingAdvantage[] = [
  {
    icon: Sparkles,
    title: 'Hoạch định nguồn nhân lực tương lai',
    description:
      'Xây dựng tầm nhìn chiến lược nhân sự dài hạn, chủ động lựa chọn và phát triển đội ngũ kế cận vững chắc.',
  },
  {
    icon: TrendingUp,
    title: 'Tối ưu quyền lợi quản lý nhân sự',
    description:
      'Nghiên cứu và đánh giá thực tế để đề xuất các chế độ phúc lợi bổ sung thoả đáng, gia tăng sự gắn kết nội bộ.',
  },
  {
    icon: PiggyBank,
    title: 'Cải thiện tiêu chuẩn lương hợp lý',
    description:
      'Giải quyết bài toán lương thưởng cân bằng giữa ngân sách và sức cạnh tranh thị trường để thu hút nhân tài phù hợp.',
  },
  {
    icon: Clock,
    title: 'Tiết kiệm thời gian, chi phí & công sức',
    description:
      'Xác định nhanh và trúng điểm nghẽn nhân sự, rút ngắn lộ trình chuẩn hoá để bộ máy vận hành trơn tru hơn.',
  },
]

export const consultingSteps: RecruitmentStep[] = [
  {
    title: 'Tiếp nhận thông tin & vấn đề nhân sự',
    description:
      'Khách hàng chia sẻ thực trạng tổ chức, mục tiêu và các bài toán nhân sự cần chuyên gia tư vấn giải pháp.',
  },
  {
    title: 'Phân tích sơ bộ & kết nối chuyên viên',
    description:
      'MPHR tiếp nhận yêu cầu, đánh giá bước đầu và cử chuyên viên phù hợp liên hệ trao đổi chi tiết.',
  },
  {
    title: 'Khảo sát thực tế, đề xuất & báo giá',
    badge: 'Trực tiếp / Online',
    description:
      'Thiết lập buổi làm việc trực tiếp hoặc trực tuyến để đánh giá hiện trạng, gửi đề xuất giải pháp và báo giá.',
  },
  {
    title: 'Xây dựng & ký kết hợp đồng',
    description:
      'Hai bên thống nhất phạm vi công việc, lộ trình thực hiện, điều khoản nghiệm thu và ký hợp đồng dịch vụ.',
  },
  {
    title: 'Triển khai dự án & nghiệm thu giai đoạn',
    description:
      'Thực hiện kế hoạch tư vấn, bàn giao sản phẩm theo từng cột mốc và nghiệm thu đúng tiến độ cam kết.',
  },
  {
    title: 'Hoàn tất dự án & hỗ trợ hậu hợp đồng',
    badge: 'Hỗ trợ sau dự án',
    description:
      'Tổng kết bàn giao, thanh toán giá trị hợp đồng còn lại và tiếp tục đồng hành giải đáp sau khi kết thúc dự án.',
  },
]

export const consultingCommitment = {
  eyebrow: 'Đồng hành chuyển đổi',
  title: 'Nâng tầm hệ thống nhân sự — Đòn bẩy cho chiến lược kinh doanh',
  description:
    'Dịch vụ tư vấn giải pháp nhân sự giúp doanh nghiệp cải thiện chất lượng vận hành bằng quy trình rõ ràng, giải phóng nguồn lực để tập trung phát triển hoạt động kinh doanh cốt lõi.',
  resourceTitle: 'Tư vấn giải pháp nhân sự chuyên sâu 24/7',
  resourceDescription:
    'Doanh nghiệp đang cần cải tổ hệ thống nhân sự hoặc thiết lập quy chế bài bản từ đầu? Liên hệ chuyên gia MPHR để được giải đáp và đề xuất phương án phù hợp.',
  resourceCta: 'Đặt lịch tư vấn',
}

export type ResearchMethod = {
  icon: LucideIcon
  code: string
  title: string
  description: string
}

export const researchToc: TocItem[] = [
  { id: 'goi-dich-vu', label: 'Các gói dịch vụ khảo sát' },
  { id: 'gia-tri', label: 'Khách hàng nhận được gì?' },
  { id: 'phuong-thuc', label: 'Phương thức khảo sát' },
  { id: 'quy-trinh', label: 'Quy trình triển khai 6 bước' },
  { id: 'cam-ket', label: 'Tư vấn khảo sát 24/7' },
]

export const researchHero = {
  breadcrumbLabel: 'Khảo sát & nghiên cứu thị trường',
  eyebrow: 'Market & HR Research',
  title: 'Khảo sát & nghiên cứu thị trường chuẩn xác, chuyên sâu',
  description:
    'Phân tích insight khách hàng, định vị thương hiệu hay đo lường mức độ hài lòng của nhân viên là cơ sở cho mọi quyết định chiến lược. Đội ngũ chuyên môn cao của MPHR triển khai khảo sát thực chứng — đảm bảo đúng tiến độ, tối ưu chi phí và minh bạch pháp lý.',
  assurances: [
    'Phản hồi phương án trong 24 giờ',
    'Bảo mật dữ liệu & xác thực OTP',
    'Triển khai đa phương thức toàn quốc',
  ],
  image: '/images/news-customer-service.png',
  imageAlt:
    'Chuyên viên khảo sát MPHR thực hiện phỏng vấn và tổng hợp dữ liệu thị trường tại trung tâm điều hành',
  badgeValue: '24 giờ',
  badgeUnit: 'Phản hồi',
  badgeEyebrow: 'Quy trình linh hoạt',
  badgeTitle: 'Báo cáo chuyên sâu, trực quan',
}

export const researchPackages: StaffingPackage[] = [
  {
    icon: MessageSquare,
    title: 'Khảo sát & thu thập ý kiến khách hàng',
    description:
      'Khai thác dữ liệu và insight thực tế của khách hàng, làm nền tảng xây dựng chiến lược marketing và kinh doanh hiệu quả cho mọi ngành nghề.',
    scope: [
      'Đo lường trải nghiệm & nhu cầu khách hàng',
      'Cơ sở hoạch định chiến lược bán hàng',
    ],
  },
  {
    icon: BarChart3,
    title: 'Khảo sát định vị thương hiệu & thị phần',
    description:
      'Nắm bắt mức độ nhận thức của thị trường về thương hiệu, sản phẩm, dịch vụ; nhận diện đối thủ cạnh tranh và xu hướng phát triển ngành.',
    scope: [
      'Đánh giá vị thế thương hiệu & sản phẩm',
      'Phân tích đối thủ & chuyển dịch thị phần',
    ],
  },
  {
    icon: DollarSign,
    title: 'Khảo sát thu nhập thị trường lao động',
    description:
      'Đánh giá mặt bằng chung của ngành thông qua mức lương và đãi ngộ trung bình theo từng vị trí, cấp bậc để xây dựng chính sách cạnh tranh.',
    scope: [
      'Benchmark mức lương theo vị trí & cấp bậc',
      'Chuẩn hoá khung đãi ngộ giữ chân nhân tài',
    ],
  },
  {
    icon: Smile,
    title: 'Khảo sát mức độ hài lòng của nhân viên',
    description:
      'Lắng nghe tâm tư và mức độ gắn kết của đội ngũ với công việc hiện tại, giúp doanh nghiệp cải thiện chính sách, môi trường làm việc và giảm nghỉ việc.',
    scope: [
      'Đo lường chỉ số gắn kết & hài lòng nội bộ',
      'Đề xuất giải pháp cải thiện chính sách nhân sự',
    ],
  },
]

export const researchBenefits: StaffingAdvantage[] = [
  {
    icon: PiggyBank,
    title: 'Chi phí tối ưu, độ chính xác cao',
    description:
      'Tiết kiệm ngân sách đáng kể so với tự triển khai nội bộ nhưng vẫn đảm bảo độ tin cậy và tính đại diện của số liệu.',
  },
  {
    icon: Users,
    title: 'Đội ngũ chuyên gia giàu kinh nghiệm',
    description:
      'Chuyên viên nghiên cứu và khảo sát viên được đào tạo bài bản, làm chủ kỹ năng khai thác thông tin đa lĩnh vực.',
  },
  {
    icon: ShieldCheck,
    title: 'Đúng thời hạn & tuân thủ pháp luật',
    description:
      'Cam kết tiến độ bàn giao rõ ràng, bảo mật thông tin người tham gia và tuân thủ đầy đủ quy định pháp lý.',
  },
  {
    icon: FileText,
    title: 'Báo cáo phân tích chi tiết, chuyên sâu',
    description:
      'Dữ liệu được tổng hợp, làm sạch và trình bày thành báo cáo chuyên sâu, hỗ trợ lãnh đạo ra quyết định nhanh.',
  },
  {
    icon: Globe,
    title: 'Tiếp cận thị trường rộng mở',
    description:
      'Khả năng tiếp cận nhanh nhiều phân khúc đối tượng và khu vực địa lý khác nhau mà doanh nghiệp đang quan tâm.',
  },
  {
    icon: Zap,
    title: 'Quy trình gọn nhẹ, linh hoạt',
    description:
      'Triển khai nhanh chóng, sẵn sàng điều chỉnh kịch bản và phạm vi mẫu theo biến động thực tế của từng dự án.',
  },
]

export const researchMethods: ResearchMethod[] = [
  {
    icon: PhoneCall,
    code: '01',
    title: 'Khảo sát qua điện thoại (CATI)',
    description:
      'Quy trình khảo sát bài bản với đội ngũ khảo sát viên giao tiếp khéo léo, kịch bản chi tiết dễ khai thác thông tin cùng hệ thống ghi nhận báo cáo linh hoạt.',
  },
  {
    icon: Laptop,
    code: '02',
    title: 'Khảo sát trực tuyến công nghệ 4.0',
    description:
      'Triển khai khảo sát online nhanh chóng, chính xác, bảo mật xác thực bằng mã OTP và cập nhật báo cáo tiến độ dự án thường xuyên.',
  },
  {
    icon: MapPin,
    code: '03',
    title: 'Phỏng vấn trực tiếp tại hiện trường',
    description:
      'Tổ chức phỏng vấn trực tiếp tại các khu vực tập trung đông người hoặc tiếp cận chọn mẫu ngẫu nhiên theo đúng tiêu chuẩn mục tiêu của khách hàng.',
  },
  {
    icon: Eye,
    code: '04',
    title: 'Khách hàng bí mật (Mystery Shopper)',
    description:
      'Sở hữu mạng lưới hàng trăm shopper và giám sát viên toàn quốc được tuyển chọn, đào tạo bài bản cùng đầy đủ trang thiết bị thu thập dữ liệu.',
  },
  {
    icon: Search,
    code: '05',
    title: 'Thu thập & nghiên cứu dữ liệu thị trường',
    description:
      'Khai thác dữ liệu quy mô lớn từ hệ thống website và công cụ tìm kiếm để tổng hợp xu hướng ngành, hành vi và bức tranh tổng thể thị trường.',
  },
]

export const researchSteps: RecruitmentStep[] = [
  {
    title: 'Tiếp nhận yêu cầu khảo sát',
    description:
      'Ghi nhận mục tiêu nghiên cứu, đối tượng khảo sát, quy mô mẫu và phạm vi khu vực từ doanh nghiệp.',
  },
  {
    title: 'Phân tích & phản hồi phương án',
    badge: 'Trong 24 giờ',
    description:
      'MPHR phân tích yêu cầu, phản hồi trong vòng 24 giờ và thảo luận chi tiết phương thức thực hiện cùng chi phí dự án.',
  },
  {
    title: 'Ký kết hợp đồng & đặt cọc',
    description:
      'Hai bên thống nhất bảng hỏi, tiêu chuẩn nghiệm thu, cam kết bảo mật và tiến hành ký hợp đồng, đặt cọc triển khai.',
  },
  {
    title: 'Thu thập, tổng hợp & phân tích thông tin',
    description:
      'Triển khai thu thập dữ liệu theo phương thức đã chọn, kiểm soát chất lượng mẫu và phân tích số liệu đa chiều.',
  },
  {
    title: 'Lập báo cáo đánh giá chuyên sâu',
    description:
      'Hoàn thiện báo cáo phân tích theo đúng yêu cầu của khách hàng, làm rõ các phát hiện và chỉ số trọng tâm.',
  },
  {
    title: 'Nghiệm thu & chăm sóc khách hàng',
    description:
      'Xác nhận hoàn thành dự án, bàn giao đầy đủ dữ liệu và thực hiện hỗ trợ chăm sóc khách hàng sau bàn giao.',
  },
]

export const researchCommitment = {
  eyebrow: 'Đối tác nghiên cứu tin cậy',
  title: 'MPHR — Giải pháp khảo sát và nghiên cứu thị trường thực chứng',
  description:
    'Với năng lực triển khai đa kênh trên toàn quốc và quy trình kiểm soát dữ liệu chặt chẽ, MPHR giúp doanh nghiệp sở hữu bức tranh thị trường và nhân sự rõ nét để ra quyết định chính xác.',
  resourceTitle: 'Nhận tư vấn phương án khảo sát 24/7',
  resourceDescription:
    'Doanh nghiệp cần khảo sát ý kiến khách hàng, định vị thương hiệu hay đo lường mức độ hài lòng nhân viên? Liên hệ MPHR để được tư vấn mẫu nghiên cứu và báo giá trong 24 giờ.',
  resourceCta: 'Nhận tư vấn khảo sát',
}
