import type { Language } from './language-context'

export type EmploymentType = 'full-time' | 'part-time'
export type JobStatus = 'open' | 'closed' | 'draft'

export type JobLocaleContent = {
  title: string
  area: string
  department: string
  salary: string
  deadline: string
  partner?: string
  summary: string
  workSchedule: string
  workAddress: string
  responsibilities: string[]
  requirements: string[]
  benefits: string[]
}

export type JobPosting = {
  id: string
  slug: string
  employmentType: EmploymentType
  status: JobStatus
  postedAt: string
  vi: JobLocaleContent
  en: JobLocaleContent
}

export const mockJobs: JobPosting[] = [
  {
    id: 'job-001',
    slug: 'operator-staff-tong-dai-vien-quan-3',
    employmentType: 'full-time',
    status: 'open',
    postedAt: '2026-12-04',
    vi: {
      title: '(Quận 3) OPERATOR STAFF - TỔNG ĐÀI VIÊN',
      area: 'Khu Vực TP.HCM (Quận 3)',
      department: 'Vận hành & Chăm sóc khách hàng',
      salary: '8.500.000 — 12.500.000 VNĐ',
      deadline: '04/12 — 10/12/2026',
      partner: 'JACCS',
      summary:
        'MPHR hỗ trợ tuyển vị trí OPERATOR STAFF - NHÂN VIÊN TỔNG ĐÀI VIÊN cho đối tác JACCS. Ký hợp đồng lao động với MPHR và sang làm việc trực tiếp tại JACCS.',
      workSchedule: 'Làm việc T2 - T7, 8h00 - 17h00',
      workAddress: 'Tòa nhà Centec, 72-74 đường Nguyễn Thị Minh Khai, Quận 3, TP.HCM',
      responsibilities: [
        'Trực tổng đài, tư vấn và tiếp nhận hồ sơ vay tiền mặt cho khách hàng có nhu cầu.',
        'Gọi điện tư vấn cho khách hàng có nhu cầu liên hệ qua các nền tảng online (không áp doanh số, không áp KPI).',
        'Hướng dẫn và hỗ trợ khách hàng hoàn tất hồ sơ vay trả góp.',
        'Hỗ trợ nhân viên hiện trường: trực các group Zalo, chuyển thông tin hỗ trợ từ nhân viên hiện trường đến bộ phận nghiệp vụ liên quan để xử lý.',
        'Phối hợp với các bộ phận liên quan để xử lý thắc mắc và khiếu nại của khách hàng.',
      ],
      requirements: [
        'Ưu tiên ứng viên dưới 30 tuổi.',
        'Tốt nghiệp từ Cao đẳng trở lên.',
        'Nhận ứng viên chưa có kinh nghiệm (được đào tạo bài bản).',
        'Cần có giọng nói dễ nghe, rõ ràng.',
        'Yêu thích việc giao tiếp và hỗ trợ khách hàng qua điện thoại.',
      ],
      benefits: [
        'Lương cứng: 8.500.000 đồng/tháng + thưởng hiệu quả công việc.',
        'Hỗ trợ gửi xe 10.000 đồng/ngày.',
        'Tham gia đầy đủ bảo hiểm theo quy định sau 02 tháng thử việc.',
        'Lương thử việc hưởng 85% lương chính thức.',
        'Được trang bị sẵn máy tính và thiết bị làm việc tại văn phòng.',
      ],
    },
    en: {
      title: '(District 3) OPERATOR STAFF - CALL CENTER AGENT',
      area: 'Ho Chi Minh City (District 3)',
      department: 'Operations & Customer Care',
      salary: '8,500,000 — 12,500,000 VND',
      deadline: '04/12 — 10/12/2026',
      partner: 'JACCS',
      summary:
        'MPHR is recruiting an OPERATOR STAFF - CALL CENTER AGENT for our partner JACCS. Successful candidates sign a labor contract with MPHR and work on-site at JACCS.',
      workSchedule: 'Mon - Sat, 8:00 AM - 5:00 PM',
      workAddress: 'Centec Tower, 72-74 Nguyen Thi Minh Khai, District 3, HCMC',
      responsibilities: [
        'Handle inbound/outbound calls, advise customers, and receive cash loan applications.',
        'Contact prospective customers who registered via online channels (no sales quota or KPI pressure).',
        'Guide and assist customers in completing installment loan documentation.',
        'Support field staff via Zalo groups and route requests to relevant operational teams.',
        'Coordinate with internal departments to resolve customer inquiries and complaints.',
      ],
      requirements: [
        'Candidates under 30 years old are preferred.',
        'College degree or higher.',
        'No prior experience required (full training provided).',
        'Clear, pleasant speaking voice.',
        'Enthusiastic about communicating and assisting customers over the phone.',
      ],
      benefits: [
        'Base salary: 8,500,000 VND/month + performance bonus.',
        'Parking allowance: 10,000 VND/day.',
        'Full social & health insurance after 2-month probation.',
        'Probation salary at 85% of official salary.',
        'Desktop computer and work equipment provided on-site.',
      ],
    },
  },
  {
    id: 'job-002',
    slug: 'chuyen-vien-tuyen-dung-mass-recruitment-ha-noi',
    employmentType: 'full-time',
    status: 'open',
    postedAt: '2026-12-02',
    vi: {
      title: 'CHUYÊN VIÊN TUYỂN DỤNG (MASS RECRUITMENT)',
      area: 'Khu Vực Hà Nội (Cầu Giấy)',
      department: 'Tuyển dụng & Cung ứng nhân lực',
      salary: '12.000.000 — 18.000.000 VNĐ',
      deadline: '02/12 — 25/12/2026',
      partner: 'MPHR Internal',
      summary:
        'Tham gia đội ngũ tuyển dụng MPHR, phụ trách tìm kiếm và sàng lọc ứng viên cho các dự án cung ứng nhân sự khối văn phòng, tài chính và bán lẻ tại khu vực miền Bắc.',
      workSchedule: 'Làm việc T2 - T6, 8h30 - 17h30',
      workAddress: 'Tòa nhà MP, Lô A17, Khu đô thị mới Cầu Giấy, Hà Nội',
      responsibilities: [
        'Tiếp nhận yêu cầu tuyển dụng từ khách hàng doanh nghiệp và lập kế hoạch tìm nguồn ứng viên.',
        'Đăng tin tuyển dụng đa kênh, khai thác dữ liệu ứng viên từ VNjobs.vn và mạng xã hội.',
        'Sàng lọc hồ sơ, phỏng vấn sơ vấn qua điện thoại và điều phối lịch phỏng vấn với đối tác.',
        'Theo dõi tỷ lệ nhận việc và đồng hành cùng ứng viên trong giai đoạn thử việc.',
      ],
      requirements: [
        'Tốt nghiệp Đại học các chuyên ngành Quản trị Nhân lực, Kinh tế hoặc liên quan.',
        'Có từ 1 năm kinh nghiệm tuyển dụng số lượng lớn hoặc headhunting.',
        'Kỹ năng giao tiếp, đàm phán và quản lý thời gian tốt.',
      ],
      benefits: [
        'Lương cứng cạnh tranh + hoa hồng theo từng vị trí tuyển thành công.',
        'Thưởng lễ, Tết, lương tháng 13 và du lịch công ty hằng năm.',
        'Môi trường B2B chuyên nghiệp, lộ trình thăng tiến rõ ràng lên Team Leader.',
      ],
    },
    en: {
      title: 'MASS RECRUITMENT SPECIALIST',
      area: 'Hanoi (Cau Giay District)',
      department: 'Recruitment & Staffing',
      salary: '12,000,000 — 18,000,000 VND',
      deadline: '02/12 — 25/12/2026',
      partner: 'MPHR Internal',
      summary:
        'Join MPHR’s recruitment team to source, screen, and place candidates for office, finance, and retail staffing projects across Northern Vietnam.',
      workSchedule: 'Mon - Fri, 8:30 AM - 5:30 PM',
      workAddress: 'MP Building, Lot A17, Cau Giay New Urban Area, Hanoi',
      responsibilities: [
        'Receive hiring briefs from enterprise clients and design multi-channel sourcing plans.',
        'Post job openings and leverage candidate pools on VNjobs.vn and social networks.',
        'Screen CVs, conduct phone interviews, and coordinate client interview schedules.',
        'Track onboarding conversion rates and support candidates during probation.',
      ],
      requirements: [
        'Bachelor’s degree in Human Resources, Economics, or related fields.',
        'At least 1 year of experience in mass recruitment or agency recruiting.',
        'Strong communication, negotiation, and time-management skills.',
      ],
      benefits: [
        'Competitive base salary + placement commission.',
        '13th-month salary, holiday bonuses, and annual company trip.',
        'Professional B2B environment with a clear career path to Team Leader.',
      ],
    },
  },
  {
    id: 'job-003',
    slug: 'cong-tac-vien-nhap-lieu-ho-so-khach-hang-part-time',
    employmentType: 'part-time',
    status: 'open',
    postedAt: '2026-12-01',
    vi: {
      title: 'CỘNG TÁC VIÊN NHẬP LIỆU & KIỂM TRA HỒ SƠ',
      area: 'Khu Vực TP.HCM (Quận 1 & Quận 3)',
      department: 'Vận hành BPO',
      salary: '4.500.000 — 6.500.000 VNĐ',
      deadline: '01/12 — 20/12/2026',
      partner: 'Đối tác Tài chính - Ngân hàng',
      summary:
        'Vị trí bán thời gian linh hoạt ca sáng hoặc ca chiều dành cho sinh viên năm 3, năm 4 hoặc ứng viên mong muốn làm việc theo ca cố định tại văn phòng.',
      workSchedule: 'Linh hoạt ca 4 tiếng/ngày (Sáng 8h00-12h00 hoặc Chiều 13h30-17h30), T2 - T6',
      workAddress: 'Quận 1 & Quận 3, TP.HCM',
      responsibilities: [
        'Kiểm tra tính đầy đủ và chính xác của hồ sơ khách hàng trên hệ thống nội bộ.',
        'Nhập liệu thông tin chứng từ theo đúng quy trình bảo mật dữ liệu.',
        'Phối hợp với trưởng ca để báo cáo các hồ sơ thiếu hoặc cần bổ sung.',
      ],
      requirements: [
        'Sinh viên Cao đẳng/Đại học hoặc đã tốt nghiệp, sử dụng thành thạo tin học văn phòng.',
        'Cẩn thận, trung thực, tốc độ đánh máy tốt.',
        'Cam kết làm tối thiểu 4 buổi/tuần.',
      ],
      benefits: [
        'Thu nhập theo giờ/ca ổn định, thanh toán đúng hạn qua tài khoản ngân hàng.',
        'Được cấp giấy xác nhận thực tập nếu có nhu cầu.',
        'Cơ hội ký hợp đồng toàn thời gian chính thức sau khi tốt nghiệp.',
      ],
    },
    en: {
      title: 'DATA ENTRY & DOCUMENT VERIFICATION ASSOCIATE',
      area: 'Ho Chi Minh City (District 1 & 3)',
      department: 'BPO Operations',
      salary: '4,500,000 — 6,500,000 VND',
      deadline: '01/12 — 20/12/2026',
      partner: 'Banking & Finance Partner',
      summary:
        'Flexible part-time morning or afternoon shift ideal for junior/senior university students or candidates seeking structured office hours.',
      workSchedule: '4 hours/day (Morning 8:00-12:00 or Afternoon 13:30-17:30), Mon - Fri',
      workAddress: 'District 1 & District 3, Ho Chi Minh City',
      responsibilities: [
        'Verify completeness and accuracy of customer documents in internal systems.',
        'Perform accurate data entry in compliance with data security standards.',
        'Report missing or incomplete records to shift supervisors.',
      ],
      requirements: [
        'College/University students or graduates proficient in MS Office.',
        'Detail-oriented, reliable, and fast typing speed.',
        'Available for at least 4 shifts per week.',
      ],
      benefits: [
        'Stable hourly/shift pay with on-time bank transfer.',
        'Internship confirmation letter provided upon request.',
        'Opportunity to transition to a full-time role after graduation.',
      ],
    },
  },
  {
    id: 'job-004',
    slug: 'nhan-vien-khao-sat-thi-truong-da-nang-part-time',
    employmentType: 'part-time',
    status: 'open',
    postedAt: '2026-11-28',
    vi: {
      title: 'NHÂN VIÊN KHẢO SÁT THỊ TRƯỜNG (FIELD SURVEYOR)',
      area: 'Khu Vực Đà Nẵng',
      department: 'Khảo sát & Nghiên cứu thị trường',
      salary: '5.500.000 — 8.000.000 VNĐ',
      deadline: '28/11 — 30/12/2026',
      partner: 'Khối Tiêu dùng nhanh (FMCG)',
      summary:
        'Thực hiện phỏng vấn khảo sát người tiêu dùng và ghi nhận dữ liệu điểm bán tại khu vực nội thành Đà Nẵng theo bảng hỏi chuẩn hóa của MPHR.',
      workSchedule: 'Bán thời gian linh hoạt theo lịch dự án (16 - 24 giờ/tuần)',
      workAddress: 'Các quận nội thành TP. Đà Nẵng',
      responsibilities: [
        'Thực hiện khảo sát trực tiếp theo danh sách điểm bán hoặc khu vực được phân công.',
        'Thu thập phản hồi khách hàng trung thực trên ứng dụng khảo sát di động.',
        'Tổng hợp báo cáo ngắn cuối ngày gửi về điều phối viên dự án.',
      ],
      requirements: [
        'Có phương tiện di chuyển cá nhân và smartphone.',
        'Giao tiếp cởi mở, trung thực và có trách nhiệm với tiến độ.',
        'Ưu tiên ứng viên có kinh nghiệm khảo sát hoặc PG/PB.',
      ],
      benefits: [
        'Thu nhập tính theo số phiếu đạt chuẩn + phụ cấp xăng xe, điện thoại.',
        'Thời gian làm việc chủ động, phù hợp người muốn tăng thu nhập.',
        'Được đào tạo kỹ năng phỏng vấn và sử dụng công cụ khảo sát chuyên nghiệp.',
      ],
    },
    en: {
      title: 'FIELD MARKET SURVEYOR',
      area: 'Da Nang City',
      department: 'Market Research & Survey',
      salary: '5,500,000 — 8,000,000 VND',
      deadline: '28/11 — 30/12/2026',
      partner: 'FMCG Enterprise Client',
      summary:
        'Conduct face-to-face consumer surveys and retail audit data collection across Da Nang using MPHR’s standardized digital questionnaire.',
      workSchedule: 'Flexible part-time by project schedule (16 - 24 hours/week)',
      workAddress: 'Central districts of Da Nang City',
      responsibilities: [
        'Conduct on-site interviews at assigned retail outlets or neighborhoods.',
        'Record accurate consumer feedback using our mobile survey application.',
        'Submit concise daily progress summaries to the project coordinator.',
      ],
      requirements: [
        'Own motorbike and smartphone.',
        'Friendly communication style, integrity, and deadline commitment.',
        'Prior experience in field surveys or brand activation is a plus.',
      ],
      benefits: [
        'Pay per validated survey + fuel and mobile allowance.',
        'Flexible hours ideal for supplemental income.',
        'Training on interviewing techniques and professional survey tools.',
      ],
    },
  },
  {
    id: 'job-005',
    slug: 'chuyen-vien-c-and-b-tinh-luong-ha-noi',
    employmentType: 'full-time',
    status: 'open',
    postedAt: '2026-12-05',
    vi: {
      title: 'CHUYÊN VIÊN C&B (TÍNH LƯƠNG & BẢO HIỂM)',
      area: 'Khu Vực Hà Nội (Đống Đa)',
      department: 'Quản lý chi hộ tiền lương (Payroll)',
      salary: '14.000.000 — 20.000.000 VNĐ',
      deadline: '05/12 — 31/12/2026',
      partner: 'MPHR Payroll Service',
      summary:
        'Phụ trách tính lương, thuế TNCN, BHXH và quản lý hồ sơ lao động cho danh mục khách hàng doanh nghiệp FDI sử dụng dịch vụ chi hộ tiền lương của MPHR.',
      workSchedule: 'Làm việc T2 - T6, 8h30 - 17h30',
      workAddress: 'Quận Đống Đa, Hà Nội',
      responsibilities: [
        'Tổng hợp công, tính lương hàng tháng, thưởng và các khoản phụ cấp cho nhân sự thuê ngoài.',
        'Thực hiện kê khai BHXH, BHYT, BHTN và quyết toán thuế TNCN đúng quy định.',
        'Giải đáp thắc mắc của người lao động và khách hàng về chế độ phúc lợi.',
      ],
      requirements: [
        'Tốt nghiệp Đại học chuyên ngành Quản trị Nhân lực, Kế toán hoặc Luật.',
        'Từ 2 năm kinh nghiệm ở vị trí C&B / Payroll tại doanh nghiệp hoặc đơn vị outsourcing.',
        'Thành thạo Excel nâng cao và phần mềm HRM.',
      ],
      benefits: [
        'Thu nhập cạnh tranh + thưởng hiệu suất theo quý.',
        'Bảo hiểm sức khỏe nâng cao sau thời gian thử việc.',
        'Được đào tạo chuyên sâu về phần mềm HRM360.',
      ],
    },
    en: {
      title: 'C&B SPECIALIST (PAYROLL & INSURANCE)',
      area: 'Hanoi (Dong Da District)',
      department: 'Payroll Outsourcing',
      salary: '14,000,000 — 20,000,000 VND',
      deadline: '05/12 — 31/12/2026',
      partner: 'MPHR Payroll Service',
      summary:
        'Manage monthly payroll calculation, PIT, social insurance, and labor compliance for FDI enterprise clients using MPHR’s payroll outsourcing service.',
      workSchedule: 'Mon - Fri, 8:30 AM - 5:30 PM',
      workAddress: 'Dong Da District, Hanoi',
      responsibilities: [
        'Consolidate timesheets and calculate monthly salaries, bonuses, and allowances.',
        'Handle social/health/unemployment insurance filings and PIT declarations.',
        'Resolve employee and client inquiries regarding compensation and benefits.',
      ],
      requirements: [
        'Bachelor’s degree in HR, Accounting, or Law.',
        'At least 2 years of experience in C&B / Payroll.',
        'Advanced Excel skills and familiarity with HRM software.',
      ],
      benefits: [
        'Competitive salary + quarterly performance bonus.',
        'Supplemental health insurance after probation.',
        'In-depth training on HRM360 platform.',
      ],
    },
  },
  {
    id: 'job-006',
    slug: 'nhan-vien-cham-soc-khach-hang-ngan-hang-tphcm',
    employmentType: 'full-time',
    status: 'open',
    postedAt: '2026-12-05',
    vi: {
      title: 'NHÂN VIÊN CHĂM SÓC KHÁCH HÀNG THẺ & TÀI KHOẢN',
      area: 'Khu Vực TP.HCM (Quận 1)',
      department: 'Tài chính - Ngân hàng',
      salary: '9.500.000 — 14.000.000 VNĐ',
      deadline: '05/12 — 28/12/2026',
      partner: 'Ngân hàng Thương mại Đối tác',
      summary:
        'Tiếp nhận cuộc gọi và yêu cầu hỗ trợ từ chủ thẻ ngân hàng qua tổng đài 24/7, tư vấn tính năng sản phẩm và xử lý tra soát giao dịch.',
      workSchedule: 'Xoay ca linh hoạt (8 tiếng/ca), nghỉ 1 ngày/tuần',
      workAddress: 'Quận 1, TP.HCM',
      responsibilities: [
        'Tiếp nhận cuộc gọi đến hỗ trợ khóa thẻ khẩn cấp, kích hoạt thẻ và tra cứu số dư.',
        'Hướng dẫn khách hàng sử dụng ứng dụng ngân hàng số an toàn.',
        'Ghi nhận phản ánh và chuyển bộ phận chuyên trách xử lý đúng SLA.',
      ],
      requirements: [
        'Tốt nghiệp Trung cấp/Cao đẳng trở lên, giọng nói chuẩn, không nói ngọng.',
        'Có thể làm việc xoay ca theo lịch phân công.',
        'Ưu tiên ứng viên có kinh nghiệm CSKH hoặc Call Center.',
      ],
      benefits: [
        'Lương cơ bản + phụ cấp ca đêm/ca gãy + thưởng chất lượng dịch vụ.',
        'Đào tạo nghiệp vụ ngân hàng có hưởng lương.',
        'Đầy đủ BHXH, BHYT, BHTN theo Luật Lao động.',
      ],
    },
    en: {
      title: 'BANKING CARD & ACCOUNT CUSTOMER CARE AGENT',
      area: 'Ho Chi Minh City (District 1)',
      department: 'Banking & Finance',
      salary: '9,500,000 — 14,000,000 VND',
      deadline: '05/12 — 28/12/2026',
      partner: 'Partner Commercial Bank',
      summary:
        'Handle inbound inquiries from bank cardholders via our 24/7 contact center, advise on digital banking features, and process transaction requests.',
      workSchedule: 'Rotating 8-hour shifts, 1 day off/week',
      workAddress: 'District 1, Ho Chi Minh City',
      responsibilities: [
        'Handle inbound calls for emergency card blocking, activation, and balance inquiries.',
        'Guide customers on secure usage of mobile banking applications.',
        'Log service tickets and escalate complex cases within SLA.',
      ],
      requirements: [
        'Vocational/College degree or higher with clear speaking voice.',
        'Willingness to work rotating shifts.',
        'Prior customer service or call center experience is a plus.',
      ],
      benefits: [
        'Base salary + shift allowance + service quality bonus.',
        'Paid banking operations training.',
        'Full statutory social and health insurance.',
      ],
    },
  },
  {
    id: 'job-007',
    slug: 'chuyen-vien-tu-van-giai-phap-nhan-su-b2b-tphcm',
    employmentType: 'full-time',
    status: 'open',
    postedAt: '2026-12-03',
    vi: {
      title: 'CHUYÊN VIÊN PHÁT TRIỂN KINH DOANH DỊCH VỤ NHÂN SỰ (B2B)',
      area: 'Khu Vực TP.HCM (Quận Bình Thạnh)',
      department: 'Kinh doanh & Tư vấn giải pháp',
      salary: '15.000.000 — 28.000.000 VNĐ',
      deadline: '03/12 — 30/12/2026',
      partner: 'MPHR Internal',
      summary:
        'Tìm kiếm và tư vấn giải pháp thuê ngoài nhân lực (Staffing, RPO, Payroll) cho khách hàng doanh nghiệp vừa và lớn tại khu vực phía Nam.',
      workSchedule: 'Làm việc T2 - T6, 8h30 - 17h30',
      workAddress: 'Quận Bình Thạnh, TP.HCM',
      responsibilities: [
        'Khai thác khách hàng doanh nghiệp có nhu cầu thuê ngoài tuyển dụng, cung ứng lao động.',
        'Phối hợp với bộ phận vận hành xây dựng đề xuất giải pháp và báo giá.',
        'Chăm sóc, duy trì và mở rộng hợp đồng dịch vụ với khách hàng hiện hữu.',
      ],
      requirements: [
        'Tốt nghiệp Đại học chuyên ngành Kinh tế, Quản trị Kinh doanh hoặc Nhân sự.',
        'Tối thiểu 1.5 năm kinh nghiệm B2B Sales (ưu tiên ngành HR/BPO).',
        'Kỹ năng thuyết trình, đàm phán và lập kế hoạch kinh doanh tốt.',
      ],
      benefits: [
        'Lương cứng cao + hoa hồng không giới hạn theo doanh số hợp đồng.',
        'Phụ cấp tiếp khách, đi lại và laptop làm việc.',
        'Cơ hội làm việc trực tiếp với lãnh đạo nhân sự các tập đoàn lớn.',
      ],
    },
    en: {
      title: 'B2B HR SOLUTIONS BUSINESS DEVELOPMENT EXECUTIVE',
      area: 'Ho Chi Minh City (Binh Thanh District)',
      department: 'Sales & HR Consulting',
      salary: '15,000,000 — 28,000,000 VND',
      deadline: '03/12 — 30/12/2026',
      partner: 'MPHR Internal',
      summary:
        'Acquire and advise enterprise clients in Southern Vietnam on HR outsourcing solutions including Staffing, RPO, and Payroll services.',
      workSchedule: 'Mon - Fri, 8:30 AM - 5:30 PM',
      workAddress: 'Binh Thanh District, Ho Chi Minh City',
      responsibilities: [
        'Prospect and develop B2B clients needing staffing, RPO, or payroll services.',
        'Collaborate with operations teams to tailor service proposals and pricing.',
        'Maintain long-term client relationships and expand account value.',
      ],
      requirements: [
        'Bachelor’s degree in Business Administration, Economics, or HR.',
        'At least 1.5 years of B2B sales experience (HR/BPO preferred).',
        'Strong presentation, negotiation, and account planning skills.',
      ],
      benefits: [
        'High base salary + uncapped commission on contract value.',
        'Client entertainment, travel allowance, and company laptop.',
        'Direct exposure to HR leaders at leading corporations.',
      ],
    },
  },
  {
    id: 'job-008',
    slug: 'nhan-vien-dieu-phoi-nhan-su-hien-truong-binh-duong',
    employmentType: 'full-time',
    status: 'open',
    postedAt: '2026-12-03',
    vi: {
      title: 'CHUYÊN VIÊN ĐIỀU PHỐI NHÂN SỰ (ON-SITE COORDINATOR)',
      area: 'Khu Vực Bình Dương (VSIP 1)',
      department: 'Cho thuê lại lao động',
      salary: '11.000.000 — 15.000.000 VNĐ',
      deadline: '03/12 — 27/12/2026',
      partner: 'Đối tác Sản xuất & Logistics',
      summary:
        'Trực tiếp quản lý, điểm danh, hỗ trợ thủ tục nhận việc và giải quyết các vấn đề phát sinh cho đội ngũ nhân sự thuê ngoài làm việc tại nhà máy đối tác.',
      workSchedule: 'Làm việc T2 - T7, 8h00 - 17h00',
      workAddress: 'KCN VSIP 1, Thuận An, Bình Dương',
      responsibilities: [
        'Tổ chức đón nhận, hướng dẫn nội quy và ký hợp đồng cho lao động mới.',
        'Theo dõi chấm công hàng ngày, điều phối ca làm việc theo kế hoạch sản xuất.',
        'Làm đầu mối liên hệ giữa ban quản lý nhà máy và bộ phận C&B MPHR.',
      ],
      requirements: [
        'Tốt nghiệp Cao đẳng/Đại học, có kinh nghiệm quản lý lao động hoặc hành chính nhân sự.',
        'Chủ động, xử lý tình huống nhanh và giao tiếp khéo léo.',
        'Sử dụng thành thạo Excel.',
      ],
      benefits: [
        'Lương cứng + phụ cấp đi lại, điện thoại.',
        'Chế độ bảo hiểm đầy đủ và thưởng lễ Tết theo quy định.',
        'Môi trường làm việc chuyên nghiệp tại khu công nghiệp chuẩn quốc tế.',
      ],
    },
    en: {
      title: 'ON-SITE STAFFING COORDINATOR',
      area: 'Binh Duong (VSIP 1 Industrial Park)',
      department: 'Labor Outsourcing',
      salary: '11,000,000 — 15,000,000 VND',
      deadline: '03/12 — 27/12/2026',
      partner: 'Manufacturing & Logistics Client',
      summary:
        'Manage onboarding, daily attendance, shift coordination, and employee support for MPHR outsourced workforce at our partner’s manufacturing plant.',
      workSchedule: 'Mon - Sat, 8:00 AM - 5:00 PM',
      workAddress: 'VSIP 1 Industrial Park, Thuan An, Binh Duong',
      responsibilities: [
        'Conduct onboarding, safety orientation, and contract signing for new workers.',
        'Track daily attendance and coordinate shifts according to production schedules.',
        'Act as primary liaison between plant management and MPHR C&B team.',
      ],
      requirements: [
        'College/Bachelor’s degree with experience in labor coordination or HR admin.',
        'Proactive problem-solving and strong interpersonal skills.',
        'Proficient in Microsoft Excel.',
      ],
      benefits: [
        'Base salary + travel and mobile allowances.',
        'Full social insurance and holiday bonuses.',
        'Professional working environment at an international industrial park.',
      ],
    },
  },
  {
    id: 'job-009',
    slug: 'nhan-vien-hanh-chinh-nhan-su-ha-noi',
    employmentType: 'full-time',
    status: 'open',
    postedAt: '2026-12-01',
    vi: {
      title: 'NHÂN VIÊN HÀNH CHÍNH NHÂN SỰ (HR ADMIN)',
      area: 'Khu Vực Hà Nội (Nam Từ Liêm)',
      department: 'Hành chính - Nhân sự',
      salary: '9.000.000 — 12.000.000 VNĐ',
      deadline: '01/12 — 24/12/2026',
      partner: 'MPHR Internal',
      summary:
        'Quản lý hồ sơ nhân sự, soạn thảo hợp đồng lao động, theo dõi phép năm và hỗ trợ các hoạt động nội bộ tại văn phòng MPHR Hà Nội.',
      workSchedule: 'Làm việc T2 - T6, 8h30 - 17h30',
      workAddress: 'Quận Nam Từ Liêm, Hà Nội',
      responsibilities: [
        'Lưu trữ, cập nhật hồ sơ nhân viên bản cứng và trên hệ thống HRM.',
        'Soạn thảo hợp đồng lao động, quyết định bổ nhiệm, điều chuyển và thanh lý.',
        'Hỗ trợ công tác hành chính văn phòng và tổ chức sự kiện gắn kết nội bộ.',
      ],
      requirements: [
        'Tốt nghiệp Cao đẳng/Đại học chuyên ngành Hành chính, Nhân sự hoặc Luật.',
        'Có từ 6 tháng - 1 năm kinh nghiệm HR Admin.',
        'Cẩn thận, chỉn chu và bảo mật thông tin.',
      ],
      benefits: [
        'Nghỉ thứ 7, Chủ nhật; thưởng tháng 13 và các ngày lễ lớn.',
        'Tham gia bảo hiểm đầy đủ sau 2 tháng thử việc.',
        'Văn phòng hiện đại, đồng nghiệp thân thiện.',
      ],
    },
    en: {
      title: 'HR ADMIN EXECUTIVE',
      area: 'Hanoi (Nam Tu Liem District)',
      department: 'Human Resources & Admin',
      salary: '9,000,000 — 12,000,000 VND',
      deadline: '01/12 — 24/12/2026',
      partner: 'MPHR Internal',
      summary:
        'Maintain employee records, prepare labor contracts, track leave balances, and support internal engagement activities at MPHR Hanoi office.',
      workSchedule: 'Mon - Fri, 8:30 AM - 5:30 PM',
      workAddress: 'Nam Tu Liem District, Hanoi',
      responsibilities: [
        'Maintain physical and digital employee files on the HRM system.',
        'Draft labor contracts, appointment letters, and offboarding documents.',
        'Support office administration and internal engagement events.',
      ],
      requirements: [
        'College/Bachelor’s degree in HR, Administration, or Law.',
        '6–12 months of experience in HR Admin.',
        'Detail-oriented with high integrity and confidentiality.',
      ],
      benefits: [
        'Weekends off, 13th-month salary, and holiday bonuses.',
        'Full statutory insurance after 2-month probation.',
        'Modern office and supportive team culture.',
      ],
    },
  },
  {
    id: 'job-010',
    slug: 'chuyen-vien-kiem-soat-chat-luong-cuoc-goi-qa-tphcm',
    employmentType: 'full-time',
    status: 'open',
    postedAt: '2026-11-30',
    vi: {
      title: 'CHUYÊN VIÊN KIỂM SOÁT CHẤT LƯỢNG CUỘC GỌI (QA CALL CENTER)',
      area: 'Khu Vực TP.HCM (Quận Tân Bình)',
      department: 'Quản lý chất lượng (QA)',
      salary: '10.500.000 — 14.000.000 VNĐ',
      deadline: '30/11 — 26/12/2026',
      partner: 'Đối tác Tài chính Tiêu dùng',
      summary:
        'Nghe và chấm điểm chất lượng cuộc gọi của đội ngũ tổng đài viên theo bộ tiêu chí nghiệp vụ, đề xuất đào tạo cải thiện kỹ năng giao tiếp và tuân thủ.',
      workSchedule: 'Làm việc T2 - T6, 8h30 - 17h30',
      workAddress: 'Quận Tân Bình, TP.HCM',
      responsibilities: [
        'Thực hiện nghe ghi âm, đánh giá và chấm điểm cuộc gọi hàng ngày theo quy chuẩn.',
        'Tổng hợp lỗi phổ biến, phản hồi trực tiếp (coaching) cho tổng đài viên.',
        'Lập báo cáo chất lượng tuần/tháng gửi quản lý dự án và đối tác.',
      ],
      requirements: [
        'Tốt nghiệp Cao đẳng trở lên, có ít nhất 1 năm kinh nghiệm QA hoặc Team Leader Call Center.',
        'Kỹ năng phân tích, lắng nghe và phản hồi mang tính xây dựng.',
        'Thành thạo Excel báo cáo.',
      ],
      benefits: [
        'Lương cứng + thưởng KPI chất lượng hàng tháng.',
        'Cơ hội phát triển lên vị trí Quality Supervisor.',
        'Đầy đủ chế độ bảo hiểm và phép năm.',
      ],
    },
    en: {
      title: 'CALL CENTER QUALITY ASSURANCE (QA) SPECIALIST',
      area: 'Ho Chi Minh City (Tan Binh District)',
      department: 'Quality Management',
      salary: '10,500,000 — 14,000,000 VND',
      deadline: '30/11 — 26/12/2026',
      partner: 'Consumer Finance Partner',
      summary:
        'Audit and score call center agent interactions against compliance and service standards, and deliver coaching feedback to elevate customer experience.',
      workSchedule: 'Mon - Fri, 8:30 AM - 5:30 PM',
      workAddress: 'Tan Binh District, Ho Chi Minh City',
      responsibilities: [
        'Listen to call recordings and score agent quality daily.',
        'Identify recurring gaps and conduct constructive coaching sessions.',
        'Prepare weekly/monthly quality reports for project managers and clients.',
      ],
      requirements: [
        'College degree or higher with at least 1 year of Call Center QA or Team Lead experience.',
        'Strong analytical, listening, and coaching skills.',
        'Proficient in Excel reporting.',
      ],
      benefits: [
        'Base salary + monthly quality KPI bonus.',
        'Career progression to Quality Supervisor.',
        'Full insurance coverage and annual leave.',
      ],
    },
  },
  {
    id: 'job-011',
    slug: 'nhan-vien-tu-van-tuyen-sinh-truc-tuyen-part-time',
    employmentType: 'part-time',
    status: 'open',
    postedAt: '2026-11-29',
    vi: {
      title: 'CỘNG TÁC VIÊN TƯ VẤN TUYỂN SINH QUA ĐIỆN THOẠI (CA TỐI)',
      area: 'Khu Vực Hà Nội (Cầu Giấy)',
      department: 'Tele-counseling',
      salary: '5.000.000 — 7.500.000 VNĐ',
      deadline: '29/11 — 29/12/2026',
      partner: 'Đối tác Giáo dục - Đào tạo',
      summary:
        'Gọi điện tư vấn lộ trình khóa học cho học viên đã đăng ký thông tin trên website trong khung giờ tối từ 17h30 - 21h00.',
      workSchedule: 'Ca tối 17h30 - 21h00 (T2 - T6), linh hoạt đăng ký 4-5 buổi/tuần',
      workAddress: 'Quận Cầu Giấy, Hà Nội',
      responsibilities: [
        'Liên hệ danh sách học viên có sẵn nhu cầu để tư vấn chương trình học phù hợp.',
        'Đặt lịch hẹn học thử hoặc tư vấn chuyên sâu với chuyên viên tuyển sinh.',
        'Cập nhật trạng thái cuộc gọi đầy đủ trên hệ thống CRM.',
      ],
      requirements: [
        'Sinh viên hoặc nhân viên văn phòng muốn làm thêm buổi tối.',
        'Giọng nói truyền cảm, tự tin giao tiếp qua điện thoại.',
        'Có tinh thần trách nhiệm với lịch ca đã đăng ký.',
      ],
      benefits: [
        'Lương cứng theo giờ + thưởng theo lịch hẹn thành công.',
        'Không yêu cầu tự tìm data khách hàng.',
        'Được đào tạo kỹ năng tư vấn chuyên nghiệp.',
      ],
    },
    en: {
      title: 'EVENING TELE-COUNSELING ASSOCIATE (PART-TIME)',
      area: 'Hanoi (Cau Giay District)',
      department: 'Tele-counseling',
      salary: '5,000,000 — 7,500,000 VND',
      deadline: '29/11 — 29/12/2026',
      partner: 'Education & Training Partner',
      summary:
        'Call prospective learners who registered online to introduce suitable course programs during evening shifts (5:30 PM - 9:00 PM).',
      workSchedule: 'Evening shift 5:30 PM - 9:00 PM (Mon - Fri), 4-5 shifts/week',
      workAddress: 'Cau Giay District, Hanoi',
      responsibilities: [
        'Contact warm leads from website registrations to advise on courses.',
        'Schedule trial classes or consultations with senior admissions advisors.',
        'Log call outcomes accurately in the CRM system.',
      ],
      requirements: [
        'University students or office workers seeking evening part-time income.',
        'Warm, confident phone communication skills.',
        'Committed to registered shift schedules.',
      ],
      benefits: [
        'Hourly base pay + bonus per qualified appointment.',
        'Warm leads provided—no cold prospecting required.',
        'Professional communication and CRM training.',
      ],
    },
  },
  {
    id: 'job-012',
    slug: 'chuyen-vien-nghien-cuu-thi-truong-tphcm',
    employmentType: 'full-time',
    status: 'open',
    postedAt: '2026-11-27',
    vi: {
      title: 'CHUYÊN VIÊN PHÂN TÍCH & NGHIÊN CỨU THỊ TRƯỜNG (MARKET RESEARCH)',
      area: 'Khu Vực TP.HCM (Quận 3)',
      department: 'Khảo sát & Nghiên cứu thị trường',
      salary: '13.000.000 — 19.000.000 VNĐ',
      deadline: '27/11 — 30/12/2026',
      partner: 'MPHR Research',
      summary:
        'Thiết kế bảng hỏi khảo sát, giám sát chất lượng thu thập dữ liệu và phân tích insight khách hàng cho các dự án nghiên cứu thị trường B2B/B2C.',
      workSchedule: 'Làm việc T2 - T6, 8h30 - 17h30',
      workAddress: 'Quận 3, TP.HCM',
      responsibilities: [
        'Xây dựng đề xuất nghiên cứu, thiết kế bảng hỏi định lượng và định tính.',
        'Điều phối đội ngũ phỏng vấn viên hiện trường và kiểm tra tính xác thực dữ liệu.',
        'Xử lý số liệu và trình bày báo cáo insight cho khách hàng.',
      ],
      requirements: [
        'Tốt nghiệp Đại học chuyên ngành Marketing, Kinh tế, Thống kê hoặc Xã hội học.',
        'Tối thiểu 1 năm kinh nghiệm làm việc tại Research Agency hoặc bộ phận Consumer Insight.',
        'Sử dụng tốt Excel, SPSS hoặc các công cụ trực quan hóa dữ liệu.',
      ],
      benefits: [
        'Lương thưởng cạnh tranh theo năng lực và dự án.',
        'Làm việc trong các dự án đa ngành (FMCG, Tài chính, Bán lẻ).',
        'Đầy đủ chế độ bảo hiểm và đào tạo chuyên môn.',
      ],
    },
    en: {
      title: 'MARKET RESEARCH ANALYST',
      area: 'Ho Chi Minh City (District 3)',
      department: 'Market Research & Survey',
      salary: '13,000,000 — 19,000,000 VND',
      deadline: '27/11 — 30/12/2026',
      partner: 'MPHR Research',
      summary:
        'Design survey questionnaires, oversee field data quality, and analyze consumer/market insights for B2B and B2C research engagements.',
      workSchedule: 'Mon - Fri, 8:30 AM - 5:30 PM',
      workAddress: 'District 3, Ho Chi Minh City',
      responsibilities: [
        'Draft research proposals and design quantitative/qualitative questionnaires.',
        'Coordinate field surveyors and validate incoming data quality.',
        'Analyze datasets and present actionable insight reports to clients.',
      ],
      requirements: [
        'Bachelor’s degree in Marketing, Economics, Statistics, or Sociology.',
        'At least 1 year of experience in a research agency or consumer insight team.',
        'Proficiency in Excel, SPSS, or data visualization tools.',
      ],
      benefits: [
        'Competitive salary + project-based bonuses.',
        'Cross-industry exposure (FMCG, Finance, Retail).',
        'Full statutory benefits and continuous learning.',
      ],
    },
  },
  {
    id: 'job-013',
    slug: 'nhan-vien-xu-ly-chung-tu-back-office-can-tho',
    employmentType: 'full-time',
    status: 'open',
    postedAt: '2026-11-26',
    vi: {
      title: 'NHÂN VIÊN XỬ LÝ CHỨNG TỪ & THẨM ĐỊNH HỒ SƠ (BACK OFFICE)',
      area: 'Khu Vực Cần Thơ',
      department: 'Vận hành BPO',
      salary: '8.000.000 — 11.000.000 VNĐ',
      deadline: '26/11 — 28/12/2026',
      partner: 'Đối tác Bảo hiểm & Tài chính',
      summary:
        'Kiểm tra tính hợp lệ của bộ chứng từ bảo hiểm/tín dụng trên hệ thống số, đối chiếu thông tin khách hàng và phê duyệt bước sơ bộ theo quy trình.',
      workSchedule: 'Làm việc T2 - T6, 8h00 - 17h00',
      workAddress: 'Quận Ninh Kiều, TP. Cần Thơ',
      responsibilities: [
        'Tiếp nhận hồ sơ điện tử từ các chi nhánh khu vực Đồng bằng sông Cửu Long.',
        'Kiểm tra, đối chiếu thông tin chứng từ theo danh mục kiểm soát rủi ro.',
        'Phối hợp với bộ phận kinh doanh bổ sung hồ sơ thiếu kịp thời.',
      ],
      requirements: [
        'Tốt nghiệp Cao đẳng/Đại học chuyên ngành Tài chính, Ngân hàng, Kế toán.',
        'Cẩn trọng, trung thực và làm việc tốt với số liệu.',
        'Chấp nhận sinh viên mới tốt nghiệp có thái độ cầu tiến.',
      ],
      benefits: [
        'Lương ổn định + phụ cấp ăn trưa.',
        'Nghỉ cuối tuần, hưởng đầy đủ bảo hiểm theo quy định.',
        'Môi trường văn phòng chuyên nghiệp, ổn định lâu dài.',
      ],
    },
    en: {
      title: 'BACK-OFFICE DOCUMENT VERIFICATION SPECIALIST',
      area: 'Can Tho City',
      department: 'BPO Operations',
      salary: '8,000,000 — 11,000,000 VND',
      deadline: '26/11 — 28/12/2026',
      partner: 'Insurance & Finance Partner',
      summary:
        'Verify digital insurance and credit application documents, cross-check customer records, and complete preliminary compliance checks.',
      workSchedule: 'Mon - Fri, 8:00 AM - 5:00 PM',
      workAddress: 'Ninh Kieu District, Can Tho City',
      responsibilities: [
        'Process digital applications submitted from Mekong Delta branches.',
        'Audit document completeness and accuracy against compliance checklists.',
        'Coordinate with sales teams to resolve missing documentation.',
      ],
      requirements: [
        'College/Bachelor’s degree in Finance, Banking, or Accounting.',
        'High attention to detail, integrity, and numerical accuracy.',
        'Fresh graduates with a strong learning attitude are welcome.',
      ],
      benefits: [
        'Stable salary + lunch allowance.',
        'Weekends off and full statutory insurance.',
        'Long-term, stable office environment.',
      ],
    },
  },
  {
    id: 'job-014',
    slug: 'thuc-tap-sinh-tuyen-dung-hr-intern-tphcm',
    employmentType: 'part-time',
    status: 'open',
    postedAt: '2026-11-25',
    vi: {
      title: 'THỰC TẬP SINH TUYỂN DỤNG (HR RECRUITMENT INTERN)',
      area: 'Khu Vực TP.HCM (Quận 3)',
      department: 'Tuyển dụng & Cung ứng nhân lực',
      salary: '3.500.000 — 5.000.000 VNĐ',
      deadline: '25/11 — 30/12/2026',
      partner: 'MPHR Internal',
      summary:
        'Hỗ trợ đăng tin tuyển dụng, sàng lọc hồ sơ ứng viên, đặt lịch phỏng vấn và tham gia các chiến dịch tuyển dụng thực tế cùng chuyên viên MPHR.',
      workSchedule: 'Tối thiểu 5 buổi/tuần (linh hoạt theo lịch học)',
      workAddress: 'Quận 3, TP.HCM',
      responsibilities: [
        'Đăng tin tuyển dụng lên các kênh việc làm và mạng xã hội.',
        'Tìm kiếm, sàng lọc CV và gọi điện mời phỏng vấn ứng viên.',
        'Hỗ trợ đón tiếp ứng viên tại văn phòng và cập nhật dữ liệu tuyển dụng.',
      ],
      requirements: [
        'Sinh viên năm 3, năm 4 các ngành Quản trị Nhân lực, Kinh tế, Ngoại ngữ.',
        'Nhanh nhẹn, giao tiếp tốt và yêu thích lĩnh vực nhân sự.',
        'Có laptop cá nhân.',
      ],
      benefits: [
        'Phụ cấp thực tập hàng tháng + thưởng theo ứng viên nhận việc.',
        'Được hướng dẫn trực tiếp 1-1 bởi Recruitment Lead.',
        'Cơ hội trở thành nhân viên chính thức sau kỳ thực tập.',
      ],
    },
    en: {
      title: 'HR RECRUITMENT INTERN (PART-TIME)',
      area: 'Ho Chi Minh City (District 3)',
      department: 'Recruitment & Staffing',
      salary: '3,500,000 — 5,000,000 VND',
      deadline: '25/11 — 30/12/2026',
      partner: 'MPHR Internal',
      summary:
        'Support job postings, CV screening, interview scheduling, and live hiring campaigns alongside MPHR’s senior recruitment specialists.',
      workSchedule: 'Minimum 5 half-days/week (flexible around class schedule)',
      workAddress: 'District 3, Ho Chi Minh City',
      responsibilities: [
        'Post job openings on career portals and social media channels.',
        'Source and screen CVs, and conduct initial phone invitations.',
        'Welcome candidates on-site and update recruitment tracking sheets.',
      ],
      requirements: [
        'Junior or senior university students in HR, Economics, or Languages.',
        'Proactive, communicative, and passionate about HR.',
        'Own laptop required.',
      ],
      benefits: [
        'Monthly internship allowance + placement bonus.',
        '1-on-1 mentorship from a Recruitment Lead.',
        'Fast-track to a full-time role upon graduation.',
      ],
    },
  },
  {
    id: 'job-015',
    slug: 'truong-nhom-tong-dai-vien-team-leader-tphcm',
    employmentType: 'full-time',
    status: 'open',
    postedAt: '2026-11-24',
    vi: {
      title: 'TRƯỞNG NHÓM TỔNG ĐÀI VIÊN (CALL CENTER TEAM LEADER)',
      area: 'Khu Vực TP.HCM (Quận 10)',
      department: 'Vận hành & Chăm sóc khách hàng',
      salary: '16.000.000 — 22.000.000 VNĐ',
      deadline: '24/11 — 31/12/2026',
      partner: 'Đối tác Thương mại Điện tử & Logistics',
      summary:
        'Quản lý, điều phối và huấn luyện đội ngũ 15–20 tổng đài viên chăm sóc khách hàng, đảm bảo các chỉ số SLA, CSAT và tỷ lệ giải quyết cuộc gọi ngay lần đầu.',
      workSchedule: 'Làm việc T2 - T7, 8h00 - 17h00',
      workAddress: 'Quận 10, TP.HCM',
      responsibilities: [
        'Phân bổ ca trực, giám sát vận hành real-time và xử lý các tình huống leo thang từ khách hàng.',
        'Đào tạo, đánh giá hiệu suất định kỳ và thúc đẩy tinh thần làm việc của nhóm.',
        'Lập báo cáo KPI vận hành gửi Giám đốc dự án và khách hàng.',
      ],
      requirements: [
        'Tốt nghiệp Cao đẳng/Đại học, tối thiểu 1.5 năm kinh nghiệm ở vị trí Team Leader Call Center.',
        'Kỹ năng lãnh đạo, giải quyết vấn đề và phân tích dữ liệu vận hành tốt.',
        'Chịu được áp lực cao trong môi trường dịch vụ khách hàng.',
      ],
      benefits: [
        'Lương cứng cạnh tranh + thưởng hiệu suất vận hành theo tháng/quý.',
        'Bảo hiểm đầy đủ, khám sức khỏe định kỳ và teambuilding.',
        'Lộ trình phát triển lên Operation Supervisor / Project Manager.',
      ],
    },
    en: {
      title: 'CALL CENTER TEAM LEADER',
      area: 'Ho Chi Minh City (District 10)',
      department: 'Operations & Customer Care',
      salary: '16,000,000 — 22,000,000 VND',
      deadline: '24/11 — 31/12/2026',
      partner: 'E-commerce & Logistics Partner',
      summary:
        'Lead, coach, and manage a team of 15–20 customer care agents to consistently achieve SLA, CSAT, and First Call Resolution targets.',
      workSchedule: 'Mon - Sat, 8:00 AM - 5:00 PM',
      workAddress: 'District 10, Ho Chi Minh City',
      responsibilities: [
        'Manage shift rosters, monitor real-time queues, and handle escalated customer cases.',
        'Coach agents, conduct performance reviews, and drive team engagement.',
        'Deliver operational KPI reports to the Project Manager and client.',
      ],
      requirements: [
        'College/Bachelor’s degree with at least 1.5 years as a Call Center Team Leader.',
        'Strong leadership, problem-solving, and operational analytics skills.',
        'Resilient under pressure in a fast-paced service environment.',
      ],
      benefits: [
        'Competitive base salary + monthly/quarterly operational bonuses.',
        'Full insurance, annual health check-up, and company retreats.',
        'Clear career path to Operation Supervisor / Project Manager.',
      ],
    },
  },
]

export function getOpenJobs(): JobPosting[] {
  return mockJobs.filter((job) => job.status === 'open')
}

export function getJobBySlug(slug: string): JobPosting | undefined {
  return mockJobs.find((job) => job.slug === slug && job.status === 'open')
}

export function getEmploymentTypeLabel(type: EmploymentType, lang: Language): string {
  if (lang === 'en') {
    return type === 'full-time' ? 'Full-time' : 'Part-time'
  }
  return type === 'full-time' ? 'Toàn thời gian' : 'Bán thời gian'
}
