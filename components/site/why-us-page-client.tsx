'use client'

import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  ChevronRight,
  Clock,
  Cpu,
  Layers,
  PiggyBank,
  ShieldCheck,
  Sliders,
  Target,
  TrendingUp,
  Users,
} from 'lucide-react'
import { SectionHeading } from '@/components/site/section-heading'
import { useLanguage } from '@/lib/language-context'

const copy = {
  vi: {
    breadcrumbHome: 'Trang chủ',
    breadcrumbCurrent: 'Lý do chọn MPHR',
    eyebrow: 'Giá trị khác biệt',
    heroTitle: 'Lý do chọn MPHR?',
    heroSubtitle:
      'MP Human Resources (MPHR) chú trọng phát triển nhân tố CON NGƯỜI, kết hợp tối ưu CÔNG NGHỆ hiện đại nhằm đưa ra GIẢI PHÁP tốt nhất về nhân sự cho doanh nghiệp.',
    ctaServices: 'Khám phá dịch vụ',
    ctaAbout: 'Tìm hiểu về MPHR',

    approachEyebrow: 'Triết lý triển khai',
    approachTitle: 'Con người làm gốc – Công nghệ dẫn đường – Giải pháp toàn diện',
    approachP1:
      'MP Human Resources triển khai các chương trình đào tạo, tuyển dụng trực tiếp và áp dụng CÔNG NGHỆ vào từng quy trình khi thực hiện các giải pháp tối ưu cho khách hàng.',
    approachP2:
      'Đối với khách hàng, MPHR khẳng định sẽ tạo ra nguồn nhân lực tốt và phù hợp nhất. Nguồn nhân lực là yếu tố cốt lõi giúp doanh nghiệp vượt qua những thách thức phía trước, bứt phá khỏi giới hạn, từ đó khẳng định vị thế trên thị trường.',
    imageAlt: 'Đội ngũ chuyên gia nhân sự MPHR tư vấn giải pháp cho doanh nghiệp',
    pillars: [
      {
        title: 'Con người',
        desc: 'Tuyển chọn kỹ lưỡng, đào tạo bài bản và đồng hành phát triển năng lực bền vững.',
      },
      {
        title: 'Công nghệ',
        desc: 'Chuẩn hóa và số hóa quy trình nhân sự, chấm công, tính lương bằng nền tảng hiện đại.',
      },
      {
        title: 'Giải pháp',
        desc: 'Thiết kế linh hoạt theo đặc thù từng ngành nghề, tối ưu chi phí và tiến độ.',
      },
    ],

    reasonsEyebrow: '6 lợi ích cốt lõi',
    reasonsTitle: 'Lý do khách hàng nên lựa chọn MPHR?',
    reasonsDesc:
      'Giải pháp thuê ngoài và quản trị nhân sự của MPHR giúp doanh nghiệp giải phóng nguồn lực, giảm rủi ro và tăng tốc tăng trưởng.',
    reasons: [
      {
        title: 'CHUYÊN MÔN HÓA, TĂNG NĂNG SUẤT',
        description:
          'Tận dụng chuyên môn hóa của đội ngũ nhân sự hiện có, MPHR giúp cho đối tác giảm bớt quá trình tốn thời gian của việc nhân viên quản lý nhân sự nội bộ.',
      },
      {
        title: 'TIẾT KIỆM CHI PHÍ',
        description:
          'Chi phí cho dịch vụ thuê ngoài thường thấp hơn chi phí tự xây dựng và duy trì đội ngũ vận hành nhân sự trong doanh nghiệp.',
      },
      {
        title: 'TIẾT KIỆM THỜI GIAN',
        description:
          'Giảm bớt thời gian tìm kiếm nhân lực, giảm gánh nặng thời gian cho hoạt động hành chính quản trị nhân lực doanh nghiệp.',
      },
      {
        title: 'GIẢM THIỂU RỦI RO',
        description:
          'Giảm rủi ro tuyển dụng sai nhân sự; giảm áp lực và ngăn ngừa sự quá tải trong công việc của bộ phận nhân sự nội bộ.',
      },
      {
        title: 'TẬP TRUNG VÀO GIÁ TRỊ CỐT LÕI CỦA KHÁCH HÀNG',
        description:
          'Khách hàng của MPHR có thể tập trung nhân lực và chi phí vào những hoạt động chính tạo ra doanh thu và giá trị quan trọng hơn, tránh lãng phí.',
      },
      {
        title: 'TĂNG TÍNH LINH HOẠT',
        description:
          'Khách hàng có thể linh hoạt trong việc bố trí, phân công công việc và phân bổ nhân viên theo từng yêu cầu công việc thực tế.',
      },
    ],
  },
  en: {
    breadcrumbHome: 'Home',
    breadcrumbCurrent: 'Why Choose MPHR',
    eyebrow: 'Our Differentiators',
    heroTitle: 'Why Choose MPHR?',
    heroSubtitle:
      'MP Human Resources (MPHR) focuses on developing PEOPLE, combined with modern TECHNOLOGY, to deliver the best HR SOLUTIONS for your enterprise.',
    ctaServices: 'Explore Services',
    ctaAbout: 'About MPHR',

    approachEyebrow: 'Our Approach',
    approachTitle: 'People First – Technology Driven – Tailored Solutions',
    approachP1:
      'MP Human Resources conducts direct recruitment and training programs while integrating TECHNOLOGY across every workflow to deliver optimal outcomes for clients.',
    approachP2:
      'We are committed to building the right, high-performing workforce for our clients—empowering businesses to overcome challenges, break through limits, and strengthen their market position.',
    imageAlt: 'MPHR HR consultants advising enterprise clients',
    pillars: [
      {
        title: 'People',
        desc: 'Rigorous screening, structured training, and continuous capability development.',
      },
      {
        title: 'Technology',
        desc: 'Standardized, digitized HR, attendance, and payroll workflows.',
      },
      {
        title: 'Solutions',
        desc: 'Flexible models tailored to each industry to optimize cost and speed.',
      },
    ],

    reasonsEyebrow: '6 Key Benefits',
    reasonsTitle: 'Why Enterprises Partner With MPHR',
    reasonsDesc:
      'MPHR’s HR outsourcing and workforce solutions help organizations free up internal bandwidth, reduce risk, and accelerate core growth.',
    reasons: [
      {
        title: 'SPECIALIZATION & HIGHER PRODUCTIVITY',
        description:
          'Leverage MPHR’s specialized HR expertise to eliminate time-consuming internal HR administration overhead.',
      },
      {
        title: 'COST EFFICIENCY',
        description:
          'Outsourcing costs are typically lower than building and maintaining an equivalent in-house HR operations team.',
      },
      {
        title: 'TIME SAVINGS',
        description:
          'Shorten talent sourcing cycles and reduce administrative burdens on your internal HR and management teams.',
      },
      {
        title: 'RISK REDUCTION',
        description:
          'Minimize mis-hire risks while preventing burnout and operational overload among your internal staff.',
      },
      {
        title: 'FOCUS ON CORE BUSINESS VALUE',
        description:
          'Reallocate talent and budget toward revenue-generating activities and strategic priorities without waste.',
      },
      {
        title: 'GREATER FLEXIBILITY',
        description:
          'Scale, assign, and redeploy workforce capacity dynamically according to real-time business demands.',
      },
    ],
  },
} as const

const pillarIcons = [Users, Cpu, Layers]
const reasonIcons = [
  TrendingUp,
  PiggyBank,
  Clock,
  ShieldCheck,
  Target,
  Sliders,
]

export function WhyUsPageClient() {
  const { lang } = useLanguage()
  const t = copy[lang]

  return (
    <>
      {/* Hero Banner */}
      <section className="border-b border-border bg-primary py-14 text-primary-foreground md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 text-xs text-primary-foreground/75"
          >
            <Link href="/" className="transition-colors hover:text-primary-foreground">
              {t.breadcrumbHome}
            </Link>
            <ChevronRight className="size-3.5" aria-hidden="true" />
            <span className="font-medium text-primary-foreground">
              {t.breadcrumbCurrent}
            </span>
          </nav>

          <div className="max-w-3xl">
            <span className="text-sm font-semibold tracking-wide text-brand uppercase">
              {t.eyebrow}
            </span>
            <h1 className="mt-3 text-3xl leading-tight font-bold tracking-tight text-balance md:text-5xl">
              {t.heroTitle}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-pretty text-primary-foreground/85 md:text-lg">
              {t.heroSubtitle}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/#dich-vu"
                className="inline-flex items-center gap-2 rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-brand-foreground transition-opacity hover:opacity-90"
              >
                {t.ctaServices}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href="/gioi-thieu"
                className="inline-flex items-center gap-2 rounded-lg border border-primary-foreground/30 px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
              >
                {t.ctaAbout}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Approach & 3 Pillars */}
      <section className="bg-background py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="flex flex-col gap-5 lg:col-span-6">
              <span className="text-sm font-semibold tracking-wide text-brand uppercase">
                {t.approachEyebrow}
              </span>
              <h2 className="text-3xl leading-tight font-bold tracking-tight text-balance text-primary md:text-4xl">
                {t.approachTitle}
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground">
                {t.approachP1}
              </p>
              <p className="text-base leading-relaxed text-muted-foreground">
                {t.approachP2}
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-border shadow-sm">
                <Image
                  src="/images/careers.png"
                  alt={t.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {t.pillars.map((pillar, idx) => {
              const Icon = pillarIcons[idx] ?? Users
              return (
                <div
                  key={pillar.title}
                  className="flex items-start gap-4 rounded-2xl border border-border bg-secondary/40 p-6"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand text-brand-foreground">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-primary">{pillar.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 6 Core Reasons */}
      <section className="border-t border-border bg-secondary/40 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            id="ly-do-lua-chon"
            eyebrow={t.reasonsEyebrow}
            title={t.reasonsTitle}
            description={t.reasonsDesc}
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {t.reasons.map((reason, idx) => {
              const Icon = reasonIcons[idx] ?? ShieldCheck
              return (
                <div
                  key={reason.title}
                  className="flex flex-col gap-3 rounded-2xl border border-border bg-background p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/60 hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex size-11 items-center justify-center rounded-xl bg-brand-soft text-brand">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-bold text-muted-foreground/60">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="text-base leading-snug font-bold text-primary">
                    {reason.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {reason.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
