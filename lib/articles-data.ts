export type ArticleCategory = 'blog' | 'news'
export type ArticleStatus = 'published' | 'draft'

export type ArticleBlock =
  | { type: 'heading'; level: 2 | 3; text: string; id?: string }
  | { type: 'paragraph'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'image'; src: string; alt: string; caption?: string }
  | { type: 'youtube'; videoId: string; title: string; caption?: string }
  | { type: 'quote'; text: string }

export type ArticleLocaleContent = {
  title: string
  summary: string
  blocks: ArticleBlock[]
}

export type Article = {
  id: string
  slug: string
  category: ArticleCategory
  coverImage: string
  coverAlt: string
  publishedAt: string
  author: string
  readTimeMinutes: number
  status: ArticleStatus
  vi: ArticleLocaleContent
  en: ArticleLocaleContent
}

const LOREM_P1 =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.'
const LOREM_P2 =
  'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.'
const LOREM_P3 =
  'Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Vestibulum tortor quam, feugiat vitae, ultricies eget, tempor sit amet, ante. Donec eu libero sit amet quam egestas semper.'

function createLoremBlocks(imageSrc: string, title: string, includeYoutube = false): ArticleBlock[] {
  const blocks: ArticleBlock[] = [
    { type: 'paragraph', text: LOREM_P1 },
    { type: 'heading', level: 2, text: '1. Tổng quan nội dung chính', id: 'tong-quan' },
    { type: 'paragraph', text: LOREM_P2 },
    { type: 'image', src: imageSrc, alt: title, caption: title },
    { type: 'heading', level: 2, text: '2. Phân tích chuyên sâu & giải pháp', id: 'phan-tich' },
    { type: 'paragraph', text: LOREM_P3 },
    {
      type: 'list',
      items: [
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
        'Integer nec odio. Praesent libero. Sed cursus ante dapibus diam.',
        'Sed nisi. Nulla quis sem at nibh elementum imperdiet.',
      ],
    },
  ]
  if (includeYoutube) {
    blocks.push({
      type: 'youtube',
      videoId: 'dQw4w9WgXcQ',
      title: `Video minh họa: ${title}`,
      caption: 'Video chia sẻ chuyên đề từ đội ngũ MPHR',
    })
  }
  blocks.push({ type: 'paragraph', text: LOREM_P1 })
  return blocks
}

export const mockArticles: Article[] = [
  // ==========================================
  // BLOG NHÂN SỰ (3 bài chi tiết + 5 bài mẫu)
  // ==========================================
  {
    id: 'blog-001',
    slug: 'cau-hoi-phong-van-vi-tri-cham-soc-khach-hang',
    category: 'blog',
    coverImage: '/images/news-customer-service.png',
    coverAlt: 'Câu hỏi phỏng vấn vị trí Chăm sóc khách hàng',
    publishedAt: '2026-12-08',
    author: 'MPHR Editorial Team',
    readTimeMinutes: 6,
    status: 'published',
    vi: {
      title: 'Câu hỏi phỏng vấn vị trí Chăm sóc khách hàng và cách trả lời hiệu quả',
      summary:
        'Trong lĩnh vực dịch vụ, Chăm sóc khách hàng (CSKH) đóng vai trò then chốt trong việc xây dựng trải nghiệm và duy trì sự hài lòng của khách hàng.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Trong lĩnh vực dịch vụ, Chăm sóc khách hàng (CSKH) đóng vai trò then chốt trong việc xây dựng trải nghiệm và duy trì sự hài lòng của khách hàng. Dưới đây là tổng hợp các câu hỏi phổ biến cùng mục đích đánh giá của nhà tuyển dụng đối với vị trí này.',
        },
        {
          type: 'heading',
          level: 2,
          text: '1. Các câu hỏi phỏng vấn tổng quát',
          id: 'cau-hoi-tong-quat',
        },
        {
          type: 'paragraph',
          text: 'Ở phần đầu buổi phỏng vấn, nhà tuyển dụng thường đặt những câu hỏi mang tính tổng quát nhằm đánh giá mức độ phù hợp của ứng viên với vị trí Chăm sóc khách hàng.',
        },
        { type: 'heading', level: 3, text: '1.1. Hãy giới thiệu về bản thân' },
        {
          type: 'paragraph',
          text: 'Gợi ý trả lời: Trình bày ngắn gọn (1–2 phút), theo hướng Hiện tại – Kinh nghiệm liên quan – Giá trị có thể mang lại cho công ty:',
        },
        {
          type: 'list',
          items: [
            'Kinh nghiệm liên quan đến CSKH hoặc giao tiếp khách hàng.',
            'Kỹ năng nổi bật (lắng nghe, giao tiếp, xử lý tình huống...).',
            'Thành tích cụ thể nếu có.',
          ],
        },
        { type: 'heading', level: 3, text: '1.2. Vì sao bạn ứng tuyển vào vị trí Chăm sóc khách hàng?' },
        {
          type: 'list',
          items: [
            'Nên thể hiện sự yêu thích công việc lắng nghe và hỗ trợ khách hàng.',
            'Nhận thức rõ đặc thù công việc (áp lực, xử lý khiếu nại...) nhưng vẫn sẵn sàng đảm nhận.',
            'Tránh trả lời chung chung như “Em muốn thử sức” mà không có định hướng rõ ràng.',
          ],
        },
        { type: 'heading', level: 3, text: '1.3. Bạn hiểu gì về công ty và sản phẩm/dịch vụ của chúng tôi?' },
        {
          type: 'list',
          items: [
            'Nêu ngắn gọn về lĩnh vực hoạt động của công ty.',
            'Đề cập đến một sản phẩm/dịch vụ cụ thể và lý do bạn mong muốn đồng hành cùng doanh nghiệp.',
          ],
        },
        {
          type: 'image',
          src: '/images/news-customer-service.png',
          alt: 'Nhân viên chăm sóc khách hàng chuyên nghiệp',
          caption: 'Kỹ năng lắng nghe và bình tĩnh là chìa khóa thành công của nhân viên CSKH',
        },
        {
          type: 'heading',
          level: 2,
          text: '2. Câu hỏi tình huống và cách trả lời hiệu quả',
          id: 'cau-hoi-tinh-huong',
        },
        {
          type: 'paragraph',
          text: 'Câu hỏi tình huống là phần “trọng tâm” của buổi phỏng vấn vị trí Chăm sóc khách hàng. Khi trả lời nhóm câu hỏi này, ứng viên nên áp dụng nguyên tắc bình tĩnh – logic – đặt khách hàng làm trung tâm.',
        },
        { type: 'heading', level: 3, text: 'Nếu khách hàng nổi giận và lớn tiếng với bạn, bạn sẽ xử lý như thế nào?' },
        {
          type: 'list',
          items: [
            'Giữ bình tĩnh và không phản ứng tiêu cực.',
            'Lắng nghe đầy đủ vấn đề, không ngắt lời.',
            'Thể hiện sự đồng cảm và xin lỗi vì trải nghiệm chưa tốt.',
            'Đưa ra giải pháp cụ thể hoặc hướng xử lý phù hợp.',
            'Theo dõi lại để đảm bảo khách hàng hài lòng.',
          ],
        },
        { type: 'heading', level: 3, text: 'Nếu bạn không biết câu trả lời cho thắc mắc của khách hàng, bạn sẽ làm gì?' },
        {
          type: 'list',
          items: [
            'Không cung cấp thông tin sai lệch.',
            'Chủ động xin phép kiểm tra lại thông tin và liên hệ bộ phận liên quan nếu cần.',
            'Phản hồi khách hàng đúng trong thời gian cam kết.',
          ],
        },
        { type: 'heading', level: 3, text: 'Nếu khách hàng yêu cầu điều vượt ngoài chính sách công ty?' },
        {
          type: 'list',
          items: [
            'Giải thích rõ ràng và nhẹ nhàng về chính sách hiện hành.',
            'Đề xuất giải pháp thay thế phù hợp hoặc trao đổi với cấp quản lý để tìm phương án tối ưu.',
          ],
        },
        {
          type: 'quote',
          text: 'Trong lĩnh vực Chăm sóc khách hàng, kỹ năng có thể đào tạo, nhưng tư duy dịch vụ và khả năng kiểm soát cảm xúc là yếu tố quyết định.',
        },
      ],
    },
    en: {
      title: 'Customer Service Interview Questions & How to Answer Effectively',
      summary:
        'In the service industry, Customer Service plays a pivotal role in shaping customer experience and sustaining satisfaction.',
      blocks: [
        {
          type: 'paragraph',
          text: 'In the service industry, Customer Service plays a pivotal role in shaping customer experience and sustaining satisfaction. Below are common interview questions and what recruiters look for.',
        },
        {
          type: 'heading',
          level: 2,
          text: '1. General Interview Questions',
          id: 'cau-hoi-tong-quat',
        },
        {
          type: 'paragraph',
          text: 'Recruiters start with general questions to assess your overall communication style and motivation for customer care roles.',
        },
        {
          type: 'image',
          src: '/images/news-customer-service.png',
          alt: 'Customer service specialist',
          caption: 'Active listening and composure are key traits of top customer service agents',
        },
        {
          type: 'heading',
          level: 2,
          text: '2. Situational Questions & Best Practices',
          id: 'cau-hoi-tinh-huong',
        },
        {
          type: 'paragraph',
          text: 'Apply the Calm – Logical – Customer-Centric framework when answering scenario-based questions.',
        },
        {
          type: 'quote',
          text: 'Technical skills can be trained, but service mindset and emotional composure are the deciding factors.',
        },
      ],
    },
  },
  {
    id: 'blog-002',
    slug: 'mien-phi-trai-nghiem-he-thong-quan-tri-nhan-su-hrm360',
    category: 'blog',
    coverImage: '/images/news-hrm360.png',
    coverAlt: 'Miễn phí trải nghiệm hệ thống quản trị nhân sự HRM360',
    publishedAt: '2026-12-05',
    author: 'MPHR Tech Team',
    readTimeMinutes: 5,
    status: 'published',
    vi: {
      title: 'MIỄN PHÍ TRẢI NGHIỆM HỆ THỐNG QUẢN TRỊ NHÂN SỰ HRM360',
      summary:
        'MPHR kết hợp cùng đội ngũ kỹ sư phần mềm ra mắt Hệ thống Quản trị nhân sự toàn diện HRM360 giúp doanh nghiệp quản lý nguồn nhân lực hiệu quả và thông minh.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Với mục tiêu không ngừng cập nhật và đổi mới, hỗ trợ các doanh nghiệp đón đầu xu hướng quản trị nhân sự trong tương lai, MPHR đã kết hợp cùng nhiều kỹ sư phần mềm để cho ra đời Hệ thống Quản trị nhân sự toàn diện (HRM360).',
        },
        {
          type: 'paragraph',
          text: 'Trong bối cảnh chi tiêu nhân sự thay đổi và nhiều công ty chuyển sang mô hình làm việc linh hoạt, việc tính toán chính xác chi phí lao động càng quan trọng. Sử dụng hệ thống quản lý nguồn nhân lực hiện đại giúp đảm bảo sự phát triển bền vững của doanh nghiệp cũng như sự hài lòng của nhân viên.',
        },
        { type: 'heading', level: 2, text: '1. HRM360 là gì?', id: 'hrm360-la-gi' },
        {
          type: 'paragraph',
          text: 'HRM360 là hệ thống quản lý tập trung vào việc tối ưu hóa nguồn nhân lực trong tổ chức, bao gồm quản lý thông tin nhân viên, tiền lương, thời gian làm việc và nhiều nghiệp vụ nhân sự chuyên sâu khác.',
        },
        {
          type: 'image',
          src: '/images/news-hrm360.png',
          alt: 'Giao diện phân tích dữ liệu nhân sự HRM360',
          caption: 'Dashboard trực quan trên hệ thống quản trị nhân sự HRM360',
        },
        { type: 'heading', level: 2, text: '2. Tính năng chính của HRM360', id: 'tinh-nang-chinh' },
        {
          type: 'list',
          items: [
            'Quản lý thông tin nhân viên: Lưu trữ thông tin cá nhân, hợp đồng lao động, kỹ năng và lịch sử làm việc.',
            'Quản lý tiền lương: Tính toán lương, quản lý thuế và theo dõi các khoản phụ cấp chính xác.',
            'Quản lý thời gian làm việc: Theo dõi giờ làm việc, nghỉ phép và lịch làm việc.',
            'Tích hợp linh hoạt với hệ thống tài chính, quản lý dự án và các ứng dụng doanh nghiệp khác.',
          ],
        },
        { type: 'heading', level: 2, text: '3. Tại sao nên chọn HRM360 từ MPHR?', id: 'tai-sao-chon' },
        {
          type: 'list',
          items: [
            'Độ tin cậy: MPHR đã xây dựng danh tiếng vững chắc trong lĩnh vực quản lý nguồn nhân lực.',
            'Hỗ trợ khách hàng: Đội ngũ hỗ trợ luôn sẵn sàng giải đáp mọi thắc mắc 24/7.',
            'Cập nhật liên tục: Cải tiến và nâng cấp đáp ứng nhu cầu ngày càng cao của doanh nghiệp.',
          ],
        },
        {
          type: 'quote',
          text: 'Hiện tại, MPHR đang cung cấp phiên bản trải nghiệm miễn phí HRM360 ver 1.0 để doanh nghiệp khám phá trọn vẹn tiện ích quản trị nhân sự số.',
        },
      ],
    },
    en: {
      title: 'FREE TRIAL: HRM360 ENTERPRISE HR MANAGEMENT SYSTEM',
      summary:
        'MPHR’s software engineering team introduces HRM360—an all-in-one HR management platform built to help businesses manage talent smarter.',
      blocks: [
        {
          type: 'paragraph',
          text: 'To help enterprises stay ahead of modern HR trends, MPHR engineered HRM360—a comprehensive Human Resource Management system designed for accuracy, speed, and workforce engagement.',
        },
        {
          type: 'image',
          src: '/images/news-hrm360.png',
          alt: 'HRM360 analytics dashboard',
          caption: 'Visual HR analytics dashboard in HRM360',
        },
        {
          type: 'list',
          items: [
            'Employee Records: Centralized profiles, labor contracts, skills, and work history.',
            'Payroll Management: Automated salary calculation, PIT, and allowances.',
            'Time & Attendance: Real-time shift tracking and leave approvals.',
            'Seamless Integrations: Connects with finance and project management tools.',
          ],
        },
      ],
    },
  },
  {
    id: 'blog-003',
    slug: 'hrm360-he-thong-quan-tri-nhan-su-toan-dien',
    category: 'blog',
    coverImage: '/images/news-planning.png',
    coverAlt: 'HRM360 – Hệ thống Quản trị nhân sự toàn diện',
    publishedAt: '2026-12-01',
    author: 'MPHR Tech Team',
    readTimeMinutes: 5,
    status: 'published',
    vi: {
      title: 'HRM360 – Hệ thống Quản trị nhân sự toàn diện',
      summary:
        'HRM360 là giải pháp quản trị nhân sự đột phá, phát triển bởi đội ngũ kỹ sư công nghệ thông tin của MPHR giúp doanh nghiệp tối ưu hóa nguồn nhân lực.',
      blocks: [
        {
          type: 'paragraph',
          text: 'HRM360 là giải pháp quản trị nhân sự đột phá, phát triển bởi đội ngũ kỹ sư công nghệ thông tin của MPHR. Với phiên bản ver 1.0, chúng tôi tự hào mang đến cho doanh nghiệp một công cụ mạnh mẽ để quản lý và tối ưu hóa nguồn nhân lực.',
        },
        { type: 'heading', level: 2, text: '1. Tổng quan về phần mềm HRM', id: 'tong-quan-hrm' },
        {
          type: 'paragraph',
          text: 'Phần mềm quản trị nhân sự (HRM) là công cụ quan trọng giúp doanh nghiệp quản lý thông tin liên quan đến nhân sự một cách tập trung, minh bạch và chính xác.',
        },
        { type: 'heading', level: 2, text: '2. Lợi ích nổi bật của HRM360', id: 'loi-ich-hrm360' },
        {
          type: 'list',
          items: [
            'Tích hợp và tổ chức dữ liệu: Tập trung hồ sơ nhân viên, lương, chấm công và quy trình liên quan.',
            'Bảo mật thông tin: Đảm bảo an toàn cho dữ liệu nhạy cảm như mức lương, CCCD, mã số thuế và hợp đồng.',
            'Tối ưu hóa quy trình công việc: Tự động hóa chấm công, tính lương, quản lý nghỉ phép và tuyển dụng.',
            'Phân quyền truy cập: Thiết lập quyền chi tiết cho từng vai trò người dùng.',
            'Tích hợp công nghệ mới: Ứng dụng AI và Machine Learning để nâng cao hiệu quả phân tích nhân sự.',
          ],
        },
        {
          type: 'image',
          src: '/images/news-planning.png',
          alt: 'Hoạch định và quản trị nhân sự toàn diện',
          caption: 'Chuyển đổi số quy trình nhân sự cùng hệ sinh thái HRM360',
        },
        {
          type: 'paragraph',
          text: 'Ngoài ra, HRM360 còn cung cấp nhiều dạng biểu đồ trực quan, giúp nhà quản lý dễ dàng thống kê và phân tích. Liên hệ ngay MPHR để nhận tài khoản trải nghiệm miễn phí!',
        },
      ],
    },
    en: {
      title: 'HRM360 – Comprehensive Human Resource Management System',
      summary:
        'Developed by MPHR’s IT engineering team, HRM360 ver 1.0 empowers enterprises with integrated, secure, and automated HR workflows.',
      blocks: [
        {
          type: 'paragraph',
          text: 'HRM360 is a breakthrough HR management solution developed by MPHR’s engineering team to streamline workforce operations.',
        },
        {
          type: 'image',
          src: '/images/news-planning.png',
          alt: 'HR planning and digital transformation',
          caption: 'Digital HR transformation with HRM360',
        },
        {
          type: 'list',
          items: [
            'Unified Employee Data & Records',
            'Enterprise-Grade Data Security & Role-Based Access',
            'Automated Attendance, Payroll & Leave Workflows',
            'AI-Assisted Workforce Analytics',
          ],
        },
      ],
    },
  },
  // +5 bài Blog Nhân sự (Lorem Ipsum)
  {
    id: 'blog-004',
    slug: 'sep-gioi-phai-xay-dung-duoc-doi-ngu-nhan-su-phi-thuong',
    category: 'blog',
    coverImage: '/images/careers.png',
    coverAlt: 'Sếp giỏi phải xây dựng được đội ngũ nhân sự phi thường',
    publishedAt: '2026-11-28',
    author: 'MPHR Editorial Team',
    readTimeMinutes: 4,
    status: 'published',
    vi: {
      title: 'Sếp giỏi phải xây dựng được đội ngũ nhân sự phi thường?',
      summary:
        'Trên thực tế, các CEO/Quản lý thường tìm nhiều cách để săn lùng nhân tài từ bên ngoài về, nhưng lại chưa tận dụng hết năng lực của đội ngũ hiện tại.',
      blocks: createLoremBlocks('/images/careers.png', 'Xây dựng đội ngũ nhân sự hiệu suất cao'),
    },
    en: {
      title: 'Great Leaders Build Extraordinary Teams',
      summary:
        'Many executives focus heavily on external talent hunting while overlooking the untapped potential within their existing workforce.',
      blocks: createLoremBlocks('/images/careers.png', 'Building High-Performing Teams'),
    },
  },
  {
    id: 'blog-005',
    slug: 'top-5-tinh-cach-phu-hop-voi-nghe-nhan-su-hr',
    category: 'blog',
    coverImage: '/images/hero.png',
    coverAlt: 'Top 5 tính cách phù hợp với nghề nhân sự HR',
    publishedAt: '2026-11-24',
    author: 'MPHR Editorial Team',
    readTimeMinutes: 4,
    status: 'published',
    vi: {
      title: 'Top 5 tính cách phù hợp với nghề nhân sự HR cần nắm rõ',
      summary:
        'Trong thời đại chuyển đổi số, vai trò của bộ phận nhân sự (HR) ngày càng trở nên chiến lược trong việc thu hút và giữ chân nhân tài.',
      blocks: createLoremBlocks('/images/hero.png', 'Chân dung nhân sự HR hiện đại'),
    },
    en: {
      title: 'Top 5 Personality Traits Suited for an HR Career',
      summary:
        'In the digital era, HR plays an increasingly strategic role in attracting, developing, and retaining top talent.',
      blocks: createLoremBlocks('/images/hero.png', 'Modern HR Competency'),
    },
  },
  {
    id: 'blog-006',
    slug: 'ke-hoach-nhan-su-quy-trinh-va-cach-thuc-hien',
    category: 'blog',
    coverImage: '/images/news-planning.png',
    coverAlt: 'Kế hoạch nhân sự - Quy trình và cách thực hiện',
    publishedAt: '2026-11-20',
    author: 'MPHR Consulting',
    readTimeMinutes: 5,
    status: 'published',
    vi: {
      title: 'Kế hoạch nhân sự – Quy trình và cách thực hiện hiệu quả cho doanh nghiệp',
      summary:
        'Kế hoạch nhân sự không chỉ là một phần quan trọng trong chiến lược phát triển mà còn là chìa khóa quyết định sự tăng trưởng bền vững.',
      blocks: createLoremBlocks('/images/news-planning.png', 'Hoạch định kế hoạch nhân sự'),
    },
    en: {
      title: 'Workforce Planning: Process & Execution for Enterprises',
      summary:
        'Strategic workforce planning is a cornerstone of sustainable business growth and cost optimization.',
      blocks: createLoremBlocks('/images/news-planning.png', 'Workforce Planning Framework'),
    },
  },
  {
    id: 'blog-007',
    slug: 'ho-so-nhan-su-quy-trinh-va-phuong-phap-quan-ly',
    category: 'blog',
    coverImage: '/images/service-payroll.png',
    coverAlt: 'Hồ sơ nhân sự: Quy trình và phương pháp quản lý chuyên nghiệp',
    publishedAt: '2026-11-15',
    author: 'MPHR Payroll & Admin',
    readTimeMinutes: 4,
    status: 'published',
    vi: {
      title: 'Hồ sơ nhân sự: Quy trình và phương pháp quản lý chuyên nghiệp',
      summary:
        'Trong môi trường kinh doanh hiện đại, hồ sơ nhân sự đóng vai trò nền tảng pháp lý và dữ liệu vận hành quan trọng của mọi doanh nghiệp.',
      blocks: createLoremBlocks('/images/service-payroll.png', 'Quản lý hồ sơ nhân sự chuẩn hóa'),
    },
    en: {
      title: 'Employee Records: Professional Management Processes',
      summary:
        'Standardized employee record management ensures legal compliance and seamless HR operations.',
      blocks: createLoremBlocks('/images/service-payroll.png', 'Employee Records Management'),
    },
  },
  {
    id: 'blog-008',
    slug: 'cat-giam-nhan-su-nhung-luu-y-giam-thieu-rui-ro',
    category: 'blog',
    coverImage: '/images/careers.png',
    coverAlt: 'Cắt giảm nhân sự - Những lưu ý để giảm thiểu rủi ro',
    publishedAt: '2026-11-10',
    author: 'MPHR Legal & HR',
    readTimeMinutes: 5,
    status: 'published',
    vi: {
      title: 'Cắt giảm nhân sự – Những lưu ý để giảm thiểu rủi ro khi tái cấu trúc',
      summary:
        'Trong bối cảnh thị trường biến động, doanh nghiệp cần nắm vững quy định pháp luật lao động và quy trình truyền thông nội bộ khi tái cấu trúc.',
      blocks: createLoremBlocks('/images/careers.png', 'Quản trị rủi ro pháp lý khi tái cấu trúc'),
    },
    en: {
      title: 'Workforce Restructuring: Key Legal & HR Risk Controls',
      summary:
        'During market shifts, enterprises must follow labor law procedures and transparent internal communication.',
      blocks: createLoremBlocks('/images/careers.png', 'HR Restructuring Compliance'),
    },
  },

  // ==========================================
  // TIN TỨC (3 bài chi tiết + 5 bài mẫu)
  // ==========================================
  {
    id: 'news-001',
    slug: 'loi-tri-an-mphr-6-tuoi',
    category: 'news',
    coverImage: '/images/hero.png',
    coverAlt: 'Chúc mừng sinh nhật 6 tuổi MPHR',
    publishedAt: '2026-12-09',
    author: 'MPHR Communications',
    readTimeMinutes: 3,
    status: 'published',
    vi: {
      title: 'Lời tri ân – Chúc mừng sinh nhật 6 tuổi MPHR!',
      summary:
        'MPHR đã có chặng đường 6 năm cùng nhau vượt qua nhiều thách thức, tạo ra nhiều thành công đáng tự hào và bước vào chương mới chuyên biệt.',
      blocks: [
        {
          type: 'paragraph',
          text: 'MPHR đã có chặng đường 6 năm cùng nhau vượt qua nhiều thách thức, tạo ra nhiều thành công đáng tự hào. Giờ đây, chúng ta đang bước vào một chương mới với sự chuyển đổi theo hướng khối dịch vụ chuyên biệt. YOU AND ME! Hãy cùng nhau tiếp tục khám phá, tạo ra những giá trị mới và viết tiếp câu chuyện riêng của MPHR.',
        },
        {
          type: 'youtube',
          videoId: 'dQw4w9WgXcQ',
          title: 'Hành trình 6 năm phát triển MPHR – You and Me',
          caption: 'Video kỷ niệm chặng đường 6 năm hình thành và phát triển của MPHR',
        },
        {
          type: 'paragraph',
          text: 'Giống như chiếc la bàn luôn chỉ về phía trước, sự cống hiến và đam mê của cán bộ nhân viên, sự tin tưởng của khách hàng và đối tác đã giúp MPHR xác định hướng đi và tiếp tục tiến lên.',
        },
        {
          type: 'youtube',
          videoId: 'aqz-KE-bpKQ',
          title: 'Lời chúc mừng từ tập thể cán bộ nhân viên MPHR',
          caption: 'Khoảnh khắc tri ân từ đại gia đình MPHR trên toàn quốc',
        },
        {
          type: 'paragraph',
          text: 'Bằng tất cả niềm tin yêu và lòng trân trọng, xin gửi lời cảm ơn chân thành đến tất cả quý đối tác cùng các thành viên trong đại gia đình MPHR!',
        },
        {
          type: 'image',
          src: '/images/hero.png',
          alt: 'Tập thể MPHR kỷ niệm 6 năm thành lập',
          caption: 'Chúc mừng sinh nhật 6 tuổi MPHR!',
        },
      ],
    },
    en: {
      title: 'Gratitude Note – Celebrating MPHR’s 6th Anniversary!',
      summary:
        'MPHR marks 6 proud years of overcoming challenges and delivering value, entering a new chapter of specialized HR services.',
      blocks: [
        {
          type: 'paragraph',
          text: 'MPHR has journeyed through 6 proud years of growth. Today, we enter a new chapter of specialized HR service excellence—together with our clients, partners, and employees.',
        },
        {
          type: 'youtube',
          videoId: 'dQw4w9WgXcQ',
          title: 'MPHR 6-Year Journey',
          caption: 'MPHR 6th Anniversary celebration video',
        },
        {
          type: 'image',
          src: '/images/hero.png',
          alt: 'MPHR team celebrating 6th anniversary',
          caption: 'Happy 6th Birthday, MPHR!',
        },
      ],
    },
  },
  {
    id: 'news-002',
    slug: 'bpo-la-gi-loi-ich-cho-doanh-nghiep-viet-nam',
    category: 'news',
    coverImage: '/images/news-planning.png',
    coverAlt: 'BPO là gì và lợi ích cho doanh nghiệp Việt Nam',
    publishedAt: '2026-12-06',
    author: 'MPHR Insights',
    readTimeMinutes: 7,
    status: 'published',
    vi: {
      title: 'BPO là gì? BPO mang đến những lợi ích gì cho các doanh nghiệp Việt Nam?',
      summary:
        'Thuật ngữ BPO không còn quá mới mẻ, nhưng để hiểu rõ tác động của BPO trong việc tối ưu chi phí và tập trung vào kinh doanh cốt lõi thì không phải doanh nghiệp nào cũng nắm vững.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Thuật ngữ BPO là một thuật ngữ không còn quá mới mẻ với các doanh nghiệp hiện nay. Đọc bài viết dưới đây để hiểu và khám phá sức mạnh mà BPO đem đến cho doanh nghiệp bạn.',
        },
        { type: 'heading', level: 2, text: '1. BPO là gì?', id: 'bpo-la-gi' },
        {
          type: 'paragraph',
          text: 'BPO viết tắt của Business Process Outsourcing: nghĩa là thuê ngoài quy trình kinh doanh. Cụ thể, BPO là thuê một đối tác thứ ba bên ngoài đã được thiết lập vững chắc và có kinh nghiệm chuyên sâu để thực hiện các công việc về quản trị nhân sự, quan hệ khách hàng, nhập liệu và vận hành quy trình.',
        },
        {
          type: 'image',
          src: '/images/news-planning.png',
          alt: 'Mô hình thuê ngoài quy trình kinh doanh BPO',
          caption: 'Thuê ngoài quy trình kinh doanh (BPO) giúp doanh nghiệp tối ưu nguồn lực',
        },
        {
          type: 'heading',
          level: 2,
          text: '2. 5 lợi ích tuyệt vời mà BPO mang lại cho doanh nghiệp',
          id: 'loi-ich-bpo',
        },
        {
          type: 'list',
          items: [
            'Giảm chi phí vận hành: Cắt giảm chi phí tuyển dụng, đào tạo và cơ sở hạ tầng cố định.',
            'Có sẵn đội ngũ chuyên gia kinh nghiệm: Đáp ứng nhanh quy mô nhân sự mà không mất thời gian xây dựng từ đầu.',
            'Tập trung vào kinh doanh cốt lõi: Ban lãnh đạo dành toàn lực cho chiến lược tăng trưởng và sản phẩm.',
            'Nguồn tiếp nhận phản hồi khách hàng trực tiếp: Cải thiện liên tục chất lượng dịch vụ.',
            'Tiếp cận công nghệ cập nhật: Hưởng lợi từ hệ thống phần mềm và quy trình chuẩn hóa của đối tác BPO.',
          ],
        },
        { type: 'heading', level: 2, text: '3. Những lưu ý quan trọng khi triển khai BPO', id: 'luu-y-bpo' },
        {
          type: 'paragraph',
          text: 'Doanh nghiệp cần chú trọng hai yếu tố cốt lõi: An ninh bảo mật thông tin & tuân thủ quy định pháp luật, đồng thời xác định rõ phạm vi công việc (SLA) và mục tiêu đo lường hiệu quả ngay từ đầu.',
        },
      ],
    },
    en: {
      title: 'What is BPO? Key Benefits for Enterprises in Vietnam',
      summary:
        'Discover how Business Process Outsourcing (BPO) helps enterprises reduce operating costs, access specialized talent, and focus on core growth.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Business Process Outsourcing (BPO) enables enterprises to delegate non-core operational workflows—such as HR, customer care, and data processing—to experienced partners.',
        },
        {
          type: 'image',
          src: '/images/news-planning.png',
          alt: 'BPO business model',
          caption: 'BPO empowers companies to scale efficiently',
        },
        {
          type: 'list',
          items: [
            'Significant operating cost reduction',
            'Immediate access to trained specialists',
            'Stronger focus on core business strategy',
            'Direct customer feedback loops',
            'Access to modern HR & contact center technology',
          ],
        },
      ],
    },
  },
  {
    id: 'news-003',
    slug: 'thong-tin-chinh-thong-ve-cong-ty-minh-phuc-mp-telecom',
    category: 'news',
    coverImage: '/images/careers.png',
    coverAlt: 'Thông tin chính thống về Công ty TNHH Minh Phúc (MP Telecom)',
    publishedAt: '2026-12-02',
    author: 'MPHR Communications',
    readTimeMinutes: 5,
    status: 'published',
    vi: {
      title: 'Công ty TNHH Minh Phúc (MP Telecom) và những thông tin chính thống cần biết',
      summary:
        'Giải đáp minh bạch về hệ sinh thái MP Group – MP Telecom: lịch sử 20 năm phát triển, giải thưởng uy tín và môi trường làm việc chuẩn mực.',
      blocks: [
        {
          type: 'paragraph',
          text: 'Trên mạng xã hội đôi khi xuất hiện những thông tin thất thiệt, gây hiểu lầm cho ứng viên và đối tác về MP Telecom. Bài viết này tổng hợp thông tin chính thống giúp bạn đọc có góc nhìn khách quan và chính xác nhất.',
        },
        {
          type: 'heading',
          level: 2,
          text: '1. Công ty Minh Phúc (MP Telecom) là công ty nào?',
          id: 'gioi-thieu-mp-telecom',
        },
        {
          type: 'paragraph',
          text: 'MP Telecom thuộc Hệ sinh thái MP Group (cùng với MPHR), trụ sở chính tại Tầng 10, tòa nhà Sudico, Đường Mễ Trì, Mỹ Đình 1, Quận Nam Từ Liêm, Hà Nội. Minh Phúc là doanh nghiệp tiên phong cung cấp dịch vụ Contact Center và BPO với hơn 20 năm phát triển và quy mô hơn 2.000 nhân sự.',
        },
        {
          type: 'paragraph',
          text: 'Là đơn vị đi đầu trong lĩnh vực Contact Center và BPO tại Việt Nam, MP Telecom đã được trao nhiều giải thưởng uy tín như: Giải thưởng Sao Khuê, Giải thưởng ICT Việt Nam, Giải thưởng Doanh nghiệp xuất sắc ASEAN.',
        },
        {
          type: 'heading',
          level: 2,
          text: '2. Văn hóa làm việc và cam kết tuân thủ pháp luật',
          id: 'van-hoa-lam-viec',
        },
        {
          type: 'paragraph',
          text: 'Văn hóa làm việc của MP Telecom và MPHR lấy tôn chỉ “tôn trọng” và tuân thủ đầy đủ Luật Lao động làm kim chỉ nam, đảm bảo chế độ đãi ngộ minh bạch, thu nhập ổn định và lộ trình đào tạo bài bản.',
        },
        {
          type: 'youtube',
          videoId: 'aqz-KE-bpKQ',
          title: 'Giới thiệu Công ty TNHH Minh Phúc (MP Telecom) qua chia sẻ thực tế',
          caption: 'Video giới thiệu môi trường làm việc và con người tại hệ sinh thái MP Group',
        },
        {
          type: 'quote',
          text: 'Quý độc giả và ứng viên vui lòng tham khảo thông tin chính thức tại website của hệ sinh thái MP Group: mpg.com.vn, mptelecom.com.vn và mphr.com.vn.',
        },
      ],
    },
    en: {
      title: 'Official Facts About Minh Phuc Co., Ltd (MP Telecom) & MP Group',
      summary:
        'Verified corporate facts on MP Telecom and the MP Group ecosystem: 20+ years of BPO & Contact Center leadership, awards, and workplace standards.',
      blocks: [
        {
          type: 'paragraph',
          text: 'MP Telecom is a founding member of the MP Group ecosystem alongside MPHR, with over 20 years of leadership in Contact Center and BPO services across Vietnam.',
        },
        {
          type: 'youtube',
          videoId: 'aqz-KE-bpKQ',
          title: 'Inside MP Telecom & MP Group',
          caption: 'Official introduction to MP Group workplace and people',
        },
      ],
    },
  },
  // +5 bài Tin tức (Lorem Ipsum)
  {
    id: 'news-004',
    slug: 'cac-chi-phi-thuc-cua-viec-quan-ly-luong-sai',
    category: 'news',
    coverImage: '/images/service-payroll.png',
    coverAlt: 'Các chi phí thực của việc quản lý lương sai',
    publishedAt: '2026-11-29',
    author: 'MPHR Payroll Insights',
    readTimeMinutes: 4,
    status: 'published',
    vi: {
      title: 'Các chi phí thực của việc quản lý lương sai trong doanh nghiệp',
      summary:
        'Quản lý lương là công việc đòi hỏi độ chính xác tuyệt đối; sai sót trong tính lương kéo theo nhiều hệ lụy về chi phí, pháp lý và niềm tin nhân sự.',
      blocks: createLoremBlocks('/images/service-payroll.png', 'Tối ưu quản trị tiền lương'),
    },
    en: {
      title: 'The Hidden Costs of Payroll Errors in Enterprises',
      summary:
        'Payroll errors carry significant financial, compliance, and employee trust costs that businesses cannot afford to overlook.',
      blocks: createLoremBlocks('/images/service-payroll.png', 'Payroll Accuracy & Compliance'),
    },
  },
  {
    id: 'news-005',
    slug: 'blockchain-ung-dung-trong-nhan-su-nhu-the-nao',
    category: 'news',
    coverImage: '/images/news-hrm360.png',
    coverAlt: 'Blockchain ứng dụng trong nhân sự như thế nào',
    publishedAt: '2026-11-25',
    author: 'MPHR Tech Insights',
    readTimeMinutes: 5,
    status: 'published',
    vi: {
      title: 'Blockchain ứng dụng trong quản trị nhân sự như thế nào?',
      summary:
        'Công nghệ Blockchain giúp xác thực hồ sơ năng lực ứng viên minh bạch, rút ngắn thời gian kiểm tra bằng cấp và bảo mật dữ liệu lao động.',
      blocks: createLoremBlocks('/images/news-hrm360.png', 'Công nghệ mới trong nhân sự', true),
    },
    en: {
      title: 'How Blockchain is Transforming Human Resources',
      summary:
        'Blockchain enables verifiable candidate credentials, faster background checks, and tamper-proof HR records.',
      blocks: createLoremBlocks('/images/news-hrm360.png', 'HR Technology Trends', true),
    },
  },
  {
    id: 'news-006',
    slug: '6-cach-quan-ly-nhan-vien-hieu-qua-tu-chuyen-gia',
    category: 'news',
    coverImage: '/images/careers.png',
    coverAlt: '6 cách quản lý nhân viên hiệu quả từ chuyên gia nhân sự',
    publishedAt: '2026-11-21',
    author: 'MPHR Editorial Team',
    readTimeMinutes: 4,
    status: 'published',
    vi: {
      title: '6 cách quản lý nhân viên hiệu quả từ các chuyên gia nhân sự',
      summary:
        'Làm sao để quản lý đội ngũ hiệu quả đi kèm tối ưu chi phí và thời gian? Cùng khám phá 6 nguyên tắc thực tiễn từ chuyên gia.',
      blocks: createLoremBlocks('/images/careers.png', 'Phương pháp quản lý nhân viên hiệu quả'),
    },
    en: {
      title: '6 Proven Employee Management Tips from HR Experts',
      summary:
        'Discover six practical principles to boost team productivity while optimizing management time and resources.',
      blocks: createLoremBlocks('/images/careers.png', 'Effective People Management'),
    },
  },
  {
    id: 'news-007',
    slug: '5-cach-khoi-phuc-nhung-quyet-dinh-tuyen-dung-sai',
    category: 'news',
    coverImage: '/images/news-planning.png',
    coverAlt: '5 cách để khôi phục những quyết định tuyển dụng sai',
    publishedAt: '2026-11-16',
    author: 'MPHR Recruitment',
    readTimeMinutes: 5,
    status: 'published',
    vi: {
      title: '5 cách để khôi phục những quyết định tuyển dụng sai lầm',
      summary:
        'Quyết định tuyển dụng chưa phù hợp gây tốn kém chi phí và thời gian; doanh nghiệp cần quy trình đánh giá sớm và khắc phục kịp thời.',
      blocks: createLoremBlocks('/images/news-planning.png', 'Giải pháp nâng cao chất lượng tuyển dụng'),
    },
    en: {
      title: '5 Ways to Recover from a Bad Hiring Decision',
      summary:
        'A mismatch in hiring is costly; learn how to spot early warning signs and course-correct effectively.',
      blocks: createLoremBlocks('/images/news-planning.png', 'Hiring Quality Recovery'),
    },
  },
  {
    id: 'news-008',
    slug: '7-meo-dao-tao-nhan-vien-cham-soc-khach-hang-tot-hon',
    category: 'news',
    coverImage: '/images/news-customer-service.png',
    coverAlt: '7 mẹo đào tạo nhân viên chăm sóc khách hàng tốt hơn',
    publishedAt: '2026-11-12',
    author: 'MPHR Training Academy',
    readTimeMinutes: 4,
    status: 'published',
    vi: {
      title: '7 mẹo để đào tạo nhân viên chăm sóc khách hàng tốt hơn',
      summary:
        'Dịch vụ khách hàng xuất sắc là nền tảng giữ chân khách hàng bền vững; nâng cao chất lượng đội ngũ CSKH bắt đầu từ quy trình đào tạo chuẩn.',
      blocks: createLoremBlocks('/images/news-customer-service.png', 'Đào tạo đội ngũ CSKH chuyên nghiệp'),
    },
    en: {
      title: '7 Tips to Train Better Customer Service Representatives',
      summary:
        'Great customer service drives long-term retention—start with a structured, empathy-driven training program.',
      blocks: createLoremBlocks('/images/news-customer-service.png', 'Customer Care Training'),
    },
  },
]

export function getArticlesByCategory(category: ArticleCategory): Article[] {
  return mockArticles.filter(
    (item) => item.category === category && item.status === 'published',
  )
}

export function getArticleBySlug(
  category: ArticleCategory,
  slug: string,
): Article | undefined {
  return mockArticles.find(
    (item) =>
      item.category === category &&
      item.slug === slug &&
      item.status === 'published',
  )
}
