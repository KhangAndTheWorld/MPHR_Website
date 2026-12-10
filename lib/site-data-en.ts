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
} from 'lucide-react'
import type {
  Article,
  MenuLink,
  NavItem,
  Reason,
  RecruitmentStep,
  ResearchMethod,
  Service,
  StaffingAdvantage,
  StaffingPackage,
  StaffingParty,
  StaffingRole,
  TocItem,
} from './site-data'

export const contactEn = {
  hotline: '024 5678 0166',
  hotlineHref: 'tel:02456780166',
  zaloHref: 'https://zalo.me/0702228565',
  email: 'admin@mphr.com.vn',
  offices: [
    {
      label: 'Hanoi',
      address:
        '10th Floor, Sudico Building, Me Tri Street, My Dinh 1, Nam Tu Liem District, Hanoi',
    },
    {
      label: 'Ho Chi Minh City',
      address: '36-38A Tran Van Du, Tan Binh District, Ho Chi Minh City',
    },
  ],
}

export const servicesEn: Service[] = [
  {
    icon: Wallet,
    title: 'Payroll Management & Disbursement',
    summary: 'End-to-end payroll, insurance & PIT',
    description:
      'Salary calculation and disbursement, labor contract administration, social insurance, and personal income tax — fast, accurate, and fully compliant.',
    href: '/dich-vu/quan-ly-chi-ho-tien-luong',
  },
  {
    icon: Users,
    title: 'Staffing & Labor Outsourcing',
    summary: 'Multi-industry, multi-level workforce supply',
    description:
      'Supplying personnel across industries and skill levels while taking full responsibility for comprehensive HR administration.',
    href: '/dich-vu/cho-thue-nhan-luc',
  },
  {
    icon: UserSearch,
    title: 'Recruitment Outsourcing',
    summary: 'End-to-end recruitment process outsourcing',
    description:
      'Managing the entire hiring lifecycle from workforce planning and screening to interviewing — helping you secure top talent while saving time and cost.',
    href: '/dich-vu/tuyen-dung-nhan-su',
  },
  {
    icon: Handshake,
    title: 'HR Solutions Consulting',
    summary: 'Headcount planning, policies & HR strategy',
    description:
      'Designing recruitment plans, headcount sizing, and standardized HR policies tailored to every stage of business growth.',
    href: '/dich-vu/tu-van-giai-phap-nhan-su',
  },
  {
    icon: ClipboardList,
    title: 'Survey & Market Research',
    summary: 'Customers, brand positioning & labor market',
    description:
      'Conducting customer surveys, brand positioning, market share, salary benchmarking, and employee satisfaction studies.',
    href: '/dich-vu/khao-sat-nghien-cuu-thi-truong',
  },
  {
    icon: LayoutDashboard,
    title: 'HRM360 HR Management Software',
    summary: 'Customizable, high-security HRM platform',
    description:
      'Highly customizable and easy to integrate with existing systems. Comprehensive HR data management, optimal security, and visual analytics.',
    href: '/#dich-vu',
    featured: true,
  },
]

export const sidebarServicesEn: { label: string; href: string }[] = servicesEn
  .filter((s) => !s.featured)
  .map((s) => ({ label: s.title, href: s.href }))

export const aboutMenuEn: MenuLink[] = [
  {
    icon: Building2,
    label: 'About MPHR',
    summary: 'Member of MP Group, comprehensive HR partner',
    href: '/gioi-thieu',
  },
  {
    icon: BadgeCheck,
    label: 'Why Choose MPHR',
    summary: 'Experienced specialists, full legal compliance',
    href: '/ly-do-chon-mphr',
  },
  {
    icon: Handshake,
    label: 'Clients & Partners',
    summary: 'Leading enterprises and corporations trusting us',
    href: '/khach-hang',
  },
]

export const reasonsEn: Reason[] = [
  {
    icon: Award,
    title: 'Experienced HR Specialists',
    description:
      'Consultants with deep insight into Vietnam’s labor market and industry-specific requirements.',
  },
  {
    icon: PiggyBank,
    title: 'Optimized Operating Costs',
    description:
      'Reduce administrative overhead and convert fixed HR costs into flexible, scalable expenses.',
  },
  {
    icon: Headset,
    title: 'Dedicated Client Care',
    description:
      'A dedicated account focal point ensuring fast response times throughout our partnership.',
  },
  {
    icon: CalendarCheck,
    title: 'On-Time & Legal Compliance',
    description:
      'Transparent workflows, strict deadline adherence, and full compliance with current labor laws.',
  },
]

export const articlesEn: Article[] = [
  {
    category: 'HRM360',
    title: 'HRM360 – Comprehensive Human Resource Management System',
    excerpt:
      'HRM360 is a breakthrough HR management solution engineered by MPHR’s dedicated IT team.',
    image: '/images/news-hrm360.png',
    imageAlt: 'Laptop screen displaying the HRM360 software dashboard',
  },
  {
    category: 'Skills',
    title:
      'Customer Service Interview Questions & How to Answer Effectively',
    excerpt:
      'In the service sector, customer care plays a pivotal role in shaping brand experience and sustaining customer satisfaction.',
    image: '/images/news-customer-service.png',
    imageAlt: 'Customer service representative wearing a headset at a contact center',
  },
  {
    category: 'Management',
    title: 'HR Planning – Processes and Best Practices for Execution',
    excerpt:
      'Human resource planning is not just part of a growth strategy — it is a decisive key to long-term business success.',
    image: '/images/news-planning.png',
    imageAlt: 'Manager arranging an organizational chart on an office desk',
  },
]

export const serviceMenuEn: MenuLink[] = servicesEn.map((s) => ({
  icon: s.icon,
  label: s.title,
  summary: s.summary,
  href: s.href,
}))

export const navItemsEn: NavItem[] = [
  { label: 'About', href: '/gioi-thieu', menu: 'about' },
  { label: 'Services', href: '/#dich-vu', menu: 'services' },
  { label: 'Careers', href: '/tuyen-dung' },
  { label: 'HR Blog', href: '/blog-nhan-su' },
  { label: 'News', href: '/tin-tuc' },
]

export const staffingTocEn: TocItem[] = [
  { id: 'ly-do-su-dung', label: 'When to Outsource?' },
  { id: 'loai-hinh-dich-vu', label: 'Staffing Service Types' },
  { id: 'loi-the', label: 'MPHR Advantages' },
  { id: 'vi-tri-cung-ung', label: 'Available Roles' },
  { id: 'cam-ket', label: 'Commitment & Contract Templates' },
]

export const staffingHeroEn = {
  breadcrumbLabel: 'Staffing & Labor Outsourcing',
  eyebrow: 'Staffing & Labor Outsourcing',
  title: 'Multi-industry staffing, flexible to your business scale',
  description:
    'According to Deloitte, roughly 80% of domestic and international enterprises partner with external staffing providers. MPHR handles the entire process from recruitment and contracting to operational management — ensuring on-time delivery, cost efficiency, and full legal transparency.',
  assurances: [
    'Response within 24 hours',
    'Full labor law compliance',
    'Transparent timelines & pricing',
  ],
  image: '/images/hero.png',
  imageAlt:
    'MPHR HR specialists discussing workforce supply plans for enterprise clients',
  videoUrl: 'https://www.youtube.com/watch?v=jxZpOp0Owfw',
  badgeValue: '80%',
  badgeUnit: 'Deloitte',
  badgeEyebrow: 'Global trend',
  badgeTitle: 'Enterprises using outsourced staffing',
}

export const staffingReasonsEn: string[] = [
  'Supplement or replace personnel promptly during temporary shortages or extended absences, boosting organizational agility.',
  'Save time and indirect costs on repetitive administrative tasks, focusing internal resources on core business priorities.',
  'Execute clear HR policies, safeguard internal compensation confidentiality, and eliminate subjectivity in people management.',
  'Rapidly scale headcount and meet complex peak-season demands without carrying year-round fixed headcount.',
  'Reduce the burden of tracking frequent updates to labor, tax, and insurance regulations across industries.',
  'Minimize risks of penalties, legal disputes, or operational disruptions during large-scale workforce fluctuations.',
  'Free internal HR staff from repetitive routine work so they can focus on strategic initiatives and innovation.',
]

export const staffingModelEn: {
  eyebrow: string
  title: string
  description: string
  parties: StaffingParty[]
} = {
  eyebrow: 'Operating Mechanism',
  title: 'Transparent 3-Party Labor Subleasing Model',
  description:
    'Your company entrusts MPHR with recruitment and HR administration. Employees sign contracts under MPHR’s legal entity while working directly at your premises with equivalent benefits and standards.',
  parties: [
    {
      role: 'Party A · Client Enterprise',
      title: 'Operational Direction & Benefits',
      description:
        'Assigns daily tasks, evaluates performance, and provides standard workplace facilities and welfare policies.',
    },
    {
      role: 'Party B · MPHR',
      title: 'Recruitment & Legal Administration',
      description:
        'Handles hiring, labor contracts, personnel files, payroll, social/health insurance, PIT, and full legal compliance.',
    },
    {
      role: 'Supplied Personnel',
      title: 'Direct On-Site Contribution',
      description:
        'Meets professional standards, integrates rapidly into workflows, and enjoys full statutory employee rights.',
    },
  ],
}

export const staffingPackagesEn: StaffingPackage[] = [
  {
    icon: Layers,
    title: 'General Labor Staffing',
    description:
      'Promptly supply large-scale workforces during production expansions or holiday peaks — avoiding post-season overstaffing.',
    scope: [
      'Rapid high-volume workforce supply',
      'Structured process & discipline training',
    ],
  },
  {
    icon: CalendarClock,
    title: 'Seasonal Labor Staffing',
    description:
      'Supplement headcount for campaigns or fixed periods; MPHR manages the complete recruitment and administration lifecycle.',
    scope: [
      'No recurring hiring overhead',
      'End-to-end operations & attendance management',
    ],
  },
  {
    icon: Clock,
    title: 'Short & Long-Term Staffing',
    description:
      'Flexible contract terms from under 1 year up to 1–20 years, tailored from general labor to specialized professionals.',
    scope: [
      'Short-term (< 1 year) & long-term (1–20 years)',
      'Flexible solutions aligned with workforce plans',
    ],
  },
  {
    icon: UserCog,
    title: 'Management, Operations & Supervision',
    description:
      'Source and supply top-tier managers, executives, controllers, and supervisors through MPHR’s specialized headhunter network.',
    scope: [
      'Access passive senior talent beyond open job boards',
      'Shorter time-to-hire & optimized cost',
    ],
  },
]

export const staffingAdvantagesEn: StaffingAdvantage[] = [
  {
    icon: TrendingUp,
    title: 'Specialization & Higher Productivity',
    description:
      'Delegate HR administration, payroll, and policy execution to MPHR specialists so your internal team can focus on value creation.',
  },
  {
    icon: ShieldCheck,
    title: 'Reduced Legal Risk',
    description:
      'Minimize mis-hires and team overload while tightly controlling labor agreements, disputes, and tax compliance.',
  },
  {
    icon: Clock,
    title: 'Faster Recruitment Turnaround',
    description:
      'Significantly cut sourcing, screening, and paperwork time — outsourced staff arrive ready to perform.',
  },
  {
    icon: PiggyBank,
    title: 'Optimized Operating Costs',
    description:
      'More cost-effective than maintaining fixed internal overhead by streamlining training, benefits, PIT, insurance, and admin expenses.',
  },
  {
    icon: Target,
    title: 'Focus on Core Value',
    description:
      'Outsourcing support functions or short-term projects lets you concentrate capital and talent on revenue-generating activities.',
  },
  {
    icon: Building2,
    title: 'Cross-Industry, Multi-Scale Experience',
    description:
      'Proven track record serving thousands of SMEs and multinational corporations with transparent timelines and pricing.',
  },
]

export const staffingRolesEn: StaffingRole[] = [
  {
    icon: Headset,
    title: 'Customer Care – Telesales',
    summary:
      'Professional customer-facing teams skilled in communication and objection handling.',
    requirements: [
      'Clear articulation and pleasant, standard voice quality',
      'Structured training in Customer Service and Telesales',
      'Strong emotional composure when handling feedback',
      'Problem-solving, closing, and data confidentiality skills',
    ],
  },
  {
    icon: Code2,
    title: 'Software Developers & IT Staff',
    summary:
      'Versatile technical talent for software development and IT system operations.',
    requirements: [
      'Strong analytical thinking and agile technical troubleshooting',
      'Effective both in collaborative teams and independently',
      'Proficient in computer systems and database management',
      'Fast onboarding into enterprise technology workflows',
    ],
  },
  {
    icon: Briefcase,
    title: 'Sales Representatives',
    summary:
      'Driven, dedicated professionals representing your brand with polish.',
    requirements: [
      'Well-equipped in communication, problem-solving, and negotiation',
      'Proven skills in prospecting and persuading clients',
      'Solid domain knowledge and hands-on sales experience',
      'Attentive, empathetic, and committed to client success',
    ],
  },
  {
    icon: UserCheck,
    title: 'Reception – Office Administration',
    summary:
      'Poised professionals ensuring smooth office operations and front-desk hospitality.',
    requirements: [
      'Bilingual English – Vietnamese communication or higher',
      'Vocational, College, or University degree',
      'Professional appearance, poise, and standard stature',
      'Flexible interpersonal and situation-handling skills',
    ],
  },
]

export const staffingCommitmentEn = {
  eyebrow: 'Leading Staffing Provider',
  title: 'MPHR — Your Trusted Staffing Partner in Vietnam',
  description:
    'Backed by an extensive network and experience serving thousands of local and international enterprises, MPHR relieves hidden HR administration burdens — guaranteeing on-time delivery, optimal costs, and legal clarity.',
  resourceTitle: 'Labor Subleasing Contract Templates & Package Advisory',
  resourceDescription:
    'Not sure which staffing model or package fits best? Contact us for legally compliant contract templates and 24/7 consultation from MPHR specialists.',
  resourceCta: 'Get Contract Templates & Advice',
}

export const recruitmentTocEn: TocItem[] = [
  { id: 'tai-sao-chon', label: 'Why Choose MPHR?' },
  { id: 'thach-thuc', label: 'In-House Hiring Challenges' },
  { id: 'goi-dich-vu', label: 'Recruitment Services' },
  { id: 'quy-trinh', label: '9-Step Delivery Process' },
  { id: 'cam-ket', label: 'Executive Search' },
]

export const recruitmentHeroEn = {
  breadcrumbLabel: 'Recruitment Outsourcing',
  eyebrow: 'Recruitment Outsourcing',
  title: 'End-to-end recruitment tailored precisely to your business needs',
  description:
    'Inheriting 19 years of BPO expertise from MP Telecom alongside a vast multi-industry candidate database, MPHR manages the full hiring lifecycle from general labor to C-level executives — cutting costs, accelerating time-to-hire, and elevating talent quality.',
  assurances: [
    'Proposal response within 24 hours',
    'Qualified shortlists in 7–21 days',
    'Strict confidentiality & replacement guarantee',
  ],
  image: '/images/careers.png',
  imageAlt:
    'MPHR recruitment specialist greeting and interviewing a candidate at the office',
  videoUrl: 'https://www.youtube.com/watch?v=G3gVymoz2MI',
  badgeValue: '19+ yrs',
  badgeUnit: 'BPO',
  badgeEyebrow: 'MP Telecom Heritage',
  badgeTitle: 'Multi-industry candidate database',
}

export const recruitmentAdvantagesEn: StaffingAdvantage[] = [
  {
    icon: Zap,
    title: 'Fast & Accurate Candidate Sourcing',
    description:
      'Analyze role requirements, source across channels, and conduct preliminary interviews to deliver thoroughly vetted profiles.',
  },
  {
    icon: PiggyBank,
    title: 'Save Cost, Time & Internal Effort',
    description:
      'Replace fragmented job-board spending and screening overload; MPHR optimizes hiring budgets even for high-volume campaigns.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Tailored to Specialized Requirements',
    description:
      'Bespoke recruitment strategies aligned with your industry, company culture, and exacting role criteria.',
  },
  {
    icon: Award,
    title: 'Rigorous, Professional Screening',
    description:
      'Multi-stage evaluation ensures candidates reaching your final interview are the strongest cultural and technical fit.',
  },
  {
    icon: Lock,
    title: 'Strict Confidentiality Guarantee',
    description:
      'Rigorous protection of company information, strategic openings, and candidate data both online and offline.',
  },
  {
    icon: Building2,
    title: 'Nationwide Multi-Industry Coverage',
    description:
      'Rich talent pools across Manufacturing, Retail, Services, Finance, IT, Beauty, and more.',
  },
]

export const recruitmentChallengesEn: string[] = [
  'Time-consuming job posting, sourcing, and resume screening across fragmented channels.',
  'Overwhelmed HR teams managing applicant tracking, follow-ups, and interview scheduling at scale.',
  'High job-board advertising costs without corresponding candidate quality.',
  'Missing out on top talent due to limited employer brand visibility.',
  'Difficulty balancing fixed recruitment budgets against fluctuating hiring demands.',
]

export const recruitmentOverviewNoteEn = {
  eyebrow: 'The Hiring Equation',
  title: 'Balance Quality — Cost — Speed with Recruitment Outsourcing',
  description:
    'From entry-level staff to senior leadership, recruitment outsourcing eliminates hiring bottlenecks while keeping your long-term growth plans on track.',
  metrics: [
    { value: '24 hrs', label: 'Response & hiring proposal' },
    { value: '7–21 days', label: 'Qualified candidate shortlist delivery' },
    { value: '50% post-warranty', label: 'Balance paid after guarantee period' },
  ],
}

export const recruitmentPackagesEn: StaffingPackage[] = [
  {
    icon: Users,
    title: 'General Labor Recruitment',
    description:
      'High-volume hiring for customer service, manual labor, textiles, and industrial manufacturing from our extensive candidate pool.',
    scope: [
      'Rapid high-volume recruitment delivery',
      'Fast screening tailored to each plant or store',
    ],
  },
  {
    icon: UserSearch,
    title: 'Mid & Senior-Level Recruitment',
    description:
      'Executive and specialist search across HR, Media, Telecom, Industry, Finance & Accounting, Technology, and more.',
    scope: [
      'Targeted talent attraction strategies',
      'Aligned with short- and long-term goals',
    ],
  },
  {
    icon: Globe,
    title: 'Online Recruitment (VNjobs.vn)',
    description:
      'The VNjobs.vn job portal developed and operated by MPHR, directly connecting employers with thousands of active candidates.',
    scope: [
      'Transparent employer–candidate matching',
      'Expanded employer brand reach',
    ],
  },
  {
    icon: FileCheck2,
    title: 'Recruitment Process Outsourcing (RPO)',
    description:
      'Full end-to-end management of your recruitment function at predictable cost, on schedule, and customized to your organization.',
    scope: [
      'End-to-end execution from job posting to onboarding',
      'Full legal compliance & clear SLA commitments',
    ],
  },
]

export const recruitmentStepsEn: RecruitmentStep[] = [
  {
    title: 'Receive Hiring Request',
    description:
      'Capture official hiring requirements and designated client points of contact.',
  },
  {
    title: 'Analyze Role Profile',
    description:
      'Clarify job titles, headcount, technical criteria, target start dates, and compensation packages.',
  },
  {
    title: 'Propose Plan & Pricing',
    badge: 'Within 24 hours',
    description:
      'MPHR responds within 24 hours to align directly with the client on execution strategy and fee structure.',
  },
  {
    title: 'Quote, Contract & Deposit',
    description:
      'Finalize service quotation, execute the recruitment agreement, and process the kickoff deposit.',
  },
  {
    title: 'Sourcing & Initial Screening',
    description:
      'Leverage our database, multi-channel headhunting, and preliminary interviews against client standards.',
  },
  {
    title: 'Deliver Shortlisted Profiles',
    badge: '7–21 days',
    description:
      'Submit vetted candidate shortlists within 7–21 days depending on role seniority and complexity.',
  },
  {
    title: 'Client Interviews',
    description:
      'Coordinate interview schedules, support technical assessments, and assist throughout selection rounds.',
  },
  {
    title: 'Offer Letter & Onboarding',
    description:
      'Client issues the formal Offer Letter to the selected candidate to begin the probationary period.',
  },
  {
    title: 'Candidate Guarantee & Settlement',
    badge: '50% final balance',
    description:
      'Confirm completion, provide aftercare, honor the replacement warranty, and settle the remaining 50% fee.',
  },
]

export const recruitmentCommitmentEn = {
  eyebrow: 'Key Leadership Talent',
  title: 'MPHR — Trusted & High-Quality Executive Recruitment',
  description:
    'With an in-depth talent database and wide industry network, MPHR rapidly builds key candidate shortlists and persuades top executives to join your leadership team.',
  resourceTitle: 'Recruitment Strategy Consultation in Hanoi & Nationwide',
  resourceDescription:
    'Need urgent high-volume hiring or senior management placement? Contact MPHR for tailored recruitment solutions and transparent pricing.',
  resourceCta: 'Get Recruitment Consultation',
}

export const consultingTocEn: TocItem[] = [
  { id: 'ly-do-chon', label: 'Why Choose MPHR' },
  { id: 'giai-phap', label: 'Consulting Solutions' },
  { id: 'loi-ich', label: 'Business Benefits' },
  { id: 'quy-trinh', label: '6-Step Consulting Process' },
  { id: 'cam-ket', label: 'Book Expert Consultation' },
]

export const consultingHeroEn = {
  breadcrumbLabel: 'HR Solutions Consulting',
  eyebrow: 'HR Advisory & Solutions',
  title: 'Integrated HR consulting, custom-built for your organization',
  description:
    'People are the core driver of business strategy execution. MPHR partners with startups, SMEs, and large corporations to solve organizational challenges at the root — transparently, compliantly, and on schedule.',
  assurances: [
    'Seasoned HR advisory experts',
    'Legal compliance & milestone commitment',
    'Post-contract advisory support',
  ],
  image: '/images/news-planning.png',
  imageAlt:
    'MPHR HR consulting team designing organizational charts and workforce plans',
  videoUrl: 'https://www.youtube.com/watch?v=XoDY70PnLZU',
  badgeValue: '24/7',
  badgeUnit: 'Support',
  badgeEyebrow: 'Post-project care',
  badgeTitle: 'Practical, tailored solutions',
}

export const consultingReasonsEn: string[] = [
  'Battle-tested HR consultants committed to on-time delivery and maximum impact.',
  'Extensive cross-industry track record serving major corporations, SMEs, and startups alike.',
  'Bespoke solutions grounded in deep understanding of Vietnam’s labor market.',
  'Dedicated partnership from initial diagnostic through final handover for complete peace of mind.',
  'Ongoing advisory and troubleshooting support even after the project and contract conclude.',
]

export const consultingOverviewNoteEn = {
  eyebrow: 'Service Overview',
  title: 'Resolve HR Bottlenecks at the Right Cost & Right Time',
  description:
    'When internal teams lack the bandwidth or specialized expertise to tackle organizational challenges, external HR consulting prevents costly long-term operational friction.',
  pillars: [
    {
      label: 'Startups & SMEs',
      description:
        'Lack dedicated HR leadership and need structured, compliant processes established from day one.',
    },
    {
      label: 'Large Enterprises',
      description:
        'Need to optimize headcount sizing, compensation frameworks, and performance standards at scale.',
    },
    {
      label: 'FDI Enterprises',
      description:
        'Require legal support for representative offices, expatriate staff, and Vietnamese labor law compliance.',
    },
  ],
}

export const consultingPackagesEn: StaffingPackage[] = [
  {
    icon: Compass,
    title: 'Recruitment & Headcount Planning',
    description:
      'Audit current workforce capacity, build headcount plans, and advise on multi-channel hiring strategies to retain top talent.',
    scope: [
      'Workforce sizing & HR budgeting',
      'Multi-channel hiring roadmap & optimization',
    ],
  },
  {
    icon: FileText,
    title: 'Compensation Policies & Performance Standards',
    description:
      'Design transparent reward policies and evaluation frameworks to eliminate inconsistencies that hinder productivity.',
    scope: [
      'Standardized HR regulations & benefit policies',
      'Clear performance appraisal criteria',
    ],
  },
  {
    icon: Scale,
    title: 'Labor Law, Insurance & Tax Compliance',
    description:
      'Synthesize and advise on the latest labor regulations while supporting transparent insurance and tax reporting.',
    scope: [
      'Up-to-date labor law compliance',
      'Transparent insurance & tax administration',
    ],
  },
  {
    icon: Globe,
    title: 'Representative Office & Expatriate HR Legalities',
    description:
      'End-to-end support for foreign enterprises establishing representative offices in Vietnam and managing expatriate staff.',
    scope: [
      'Representative office licensing dossiers',
      'Expatriate recruitment & administration',
    ],
  },
]

export const consultingBenefitsEn: StaffingAdvantage[] = [
  {
    icon: Sparkles,
    title: 'Future-Ready Workforce Planning',
    description:
      'Build a long-term HR vision to proactively select and develop a resilient leadership pipeline.',
  },
  {
    icon: TrendingUp,
    title: 'Optimized Employee Welfare',
    description:
      'Evaluate real-world needs to recommend competitive supplementary benefits that strengthen engagement.',
  },
  {
    icon: PiggyBank,
    title: 'Competitive & Sustainable Pay Structures',
    description:
      'Balance budget discipline with market competitiveness to attract and retain the right talent.',
  },
  {
    icon: Clock,
    title: 'Save Time, Cost & Effort',
    description:
      'Pinpoint HR bottlenecks quickly and shorten the path to standardized, smooth operations.',
  },
]

export const consultingStepsEn: RecruitmentStep[] = [
  {
    title: 'Intake HR Challenges & Context',
    description:
      'Client shares organizational status, business goals, and key HR challenges needing expert solutions.',
  },
  {
    title: 'Preliminary Analysis & Specialist Match',
    description:
      'MPHR reviews requirements and assigns the most relevant senior consultant for detailed discovery.',
  },
  {
    title: 'On-Site / Online Diagnostic & Proposal',
    badge: 'In-Person / Online',
    description:
      'Conduct discovery sessions to assess current state, then deliver a tailored solution proposal and quotation.',
  },
  {
    title: 'Contract Finalization & Signing',
    description:
      'Align on scope of work, implementation roadmap, acceptance criteria, and sign the service contract.',
  },
  {
    title: 'Execution & Milestone Acceptance',
    description:
      'Execute the consulting plan, deliver artifacts at each milestone, and sign off on schedule.',
  },
  {
    title: 'Project Handover & Post-Contract Support',
    badge: 'Post-project care',
    description:
      'Complete final handover, settle remaining contract balance, and provide ongoing post-project advisory.',
  },
]

export const consultingCommitmentEn = {
  eyebrow: 'Transformation Partner',
  title: 'Elevate Your HR System — Power Your Business Strategy',
  description:
    'HR consulting improves operational quality through clear processes, freeing internal capacity to focus on core revenue growth.',
  resourceTitle: 'In-Depth HR Solutions Consulting 24/7',
  resourceDescription:
    'Looking to restructure your HR system or establish compliant policies from scratch? Connect with MPHR experts for tailored advice.',
  resourceCta: 'Schedule Consultation',
}

export const researchTocEn: TocItem[] = [
  { id: 'goi-dich-vu', label: 'Survey Service Packages' },
  { id: 'gia-tri', label: 'What Do Clients Receive?' },
  { id: 'phuong-thuc', label: 'Research Methodologies' },
  { id: 'quy-trinh', label: '6-Step Execution Process' },
  { id: 'cam-ket', label: '24/7 Research Advisory' },
]

export const researchHeroEn = {
  breadcrumbLabel: 'Survey & Market Research',
  eyebrow: 'Market & HR Research',
  title: 'Accurate, in-depth market surveys and research',
  description:
    'Customer insights, brand positioning, and employee satisfaction metrics underpin every sound strategic decision. MPHR’s research specialists execute evidence-based surveys — on time, cost-effectively, and with strict legal compliance.',
  assurances: [
    'Proposal response within 24 hours',
    'Data security & OTP verification',
    'Nationwide multi-channel execution',
  ],
  image: '/images/news-customer-service.png',
  imageAlt:
    'MPHR research specialists conducting interviews and synthesizing market data at the operations center',
  badgeValue: '24 hrs',
  badgeUnit: 'Response',
  badgeEyebrow: 'Agile methodology',
  badgeTitle: 'In-depth, visual reports',
}

export const researchPackagesEn: StaffingPackage[] = [
  {
    icon: MessageSquare,
    title: 'Customer Feedback & Insight Surveys',
    description:
      'Capture real customer data and actionable insights to power marketing and sales strategies across industries.',
    scope: [
      'Measure customer experience & demand',
      'Data-driven foundation for sales planning',
    ],
  },
  {
    icon: BarChart3,
    title: 'Brand Positioning & Market Share Research',
    description:
      'Assess market awareness of your brand, products, and services while mapping competitors and industry trends.',
    scope: [
      'Evaluate brand & product positioning',
      'Competitor & market-share shift analysis',
    ],
  },
  {
    icon: DollarSign,
    title: 'Labor Market Compensation Surveys',
    description:
      'Benchmark industry compensation and average benefits by role and seniority to build competitive pay policies.',
    scope: [
      'Salary benchmarking by role & level',
      'Standardized retention-focused reward bands',
    ],
  },
  {
    icon: Smile,
    title: 'Employee Satisfaction & Engagement Surveys',
    description:
      'Listen to employee sentiment and engagement levels to improve workplace culture, policies, and retention.',
    scope: [
      'Measure internal engagement & satisfaction',
      'Actionable recommendations to reduce turnover',
    ],
  },
]

export const researchBenefitsEn: StaffingAdvantage[] = [
  {
    icon: PiggyBank,
    title: 'Optimal Cost, High Accuracy',
    description:
      'Save significantly compared to in-house execution while ensuring statistical reliability and sample representativeness.',
  },
  {
    icon: Users,
    title: 'Experienced Research Specialists',
    description:
      'Trained researchers and interviewers skilled in extracting accurate insights across diverse sectors.',
  },
  {
    icon: ShieldCheck,
    title: 'On-Time & Legally Compliant',
    description:
      'Clear delivery commitments, strict respondent data privacy, and full regulatory compliance.',
  },
  {
    icon: FileText,
    title: 'Detailed Analytical Reporting',
    description:
      'Data is cleaned, synthesized, and presented in executive-ready reports for fast decision-making.',
  },
  {
    icon: Globe,
    title: 'Broad Market Reach',
    description:
      'Rapid access to target demographic segments and geographic regions nationwide.',
  },
  {
    icon: Zap,
    title: 'Lean, Flexible Workflow',
    description:
      'Fast deployment with agile adjustments to questionnaires and sample scopes as project needs evolve.',
  },
]

export const researchMethodsEn: ResearchMethod[] = [
  {
    icon: PhoneCall,
    code: '01',
    title: 'Telephone Surveys (CATI)',
    description:
      'Structured calling workflows with tactful interviewers, detailed questionnaires, and flexible real-time reporting.',
  },
  {
    icon: Laptop,
    code: '02',
    title: 'Digital 4.0 Online Surveys',
    description:
      'Fast, accurate online surveys secured with OTP authentication and regular progress dashboards.',
  },
  {
    icon: MapPin,
    code: '03',
    title: 'On-Site Face-to-Face Interviews',
    description:
      'In-person interviews at high-traffic venues or randomized target sampling aligned with client criteria.',
  },
  {
    icon: Eye,
    code: '04',
    title: 'Mystery Shopper Audits',
    description:
      'Nationwide network of hundreds of vetted, trained mystery shoppers and supervisors equipped for field data capture.',
  },
  {
    icon: Search,
    code: '05',
    title: 'Market Data Mining & Desk Research',
    description:
      'Large-scale web and search intelligence gathering to synthesize industry trends, behaviors, and market landscapes.',
  },
]

export const researchStepsEn: RecruitmentStep[] = [
  {
    title: 'Receive Research Brief',
    description:
      'Capture research objectives, target respondents, sample size, and geographic scope.',
  },
  {
    title: 'Analyze & Propose Methodology',
    badge: 'Within 24 hours',
    description:
      'MPHR analyzes requirements, responds within 24 hours, and aligns on methodology and project budget.',
  },
  {
    title: 'Contract Signing & Deposit',
    description:
      'Finalize questionnaires, acceptance standards, and NDAs, then sign the contract and process the deposit.',
  },
  {
    title: 'Data Collection & Analysis',
    description:
      'Execute fieldwork via selected channels, enforce sample quality control, and perform multi-dimensional analysis.',
  },
  {
    title: 'Deliver In-Depth Evaluation Report',
    description:
      'Compile comprehensive analytical reports highlighting key findings and actionable metrics.',
  },
  {
    title: 'Acceptance & Aftercare',
    description:
      'Confirm project completion, hand over full datasets, and provide post-delivery client support.',
  },
]

export const researchCommitmentEn = {
  eyebrow: 'Trusted Research Partner',
  title: 'MPHR — Evidence-Based Survey & Market Research Solutions',
  description:
    'With nationwide multi-channel execution and rigorous data quality control, MPHR equips your business with clear market and workforce intelligence for confident decisions.',
  resourceTitle: '24/7 Survey Methodology Consultation',
  resourceDescription:
    'Need customer feedback, brand positioning, or employee engagement surveys? Contact MPHR for sample designs and a quote within 24 hours.',
  resourceCta: 'Get Survey Consultation',
}
