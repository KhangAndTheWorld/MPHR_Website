'use client'

import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronRight,
  Compass,
  HeartHandshake,
  ShieldCheck,
  Smile,
  Sparkles,
  Target,
  Users,
} from 'lucide-react'
import { SectionHeading } from '@/components/site/section-heading'
import { useLanguage } from '@/lib/language-context'

const copy = {
  vi: {
    breadcrumbHome: 'Trang chủ',
    breadcrumbCurrent: 'Giới thiệu',
    eyebrow: 'Hệ sinh thái MP Group',
    heroTitle: 'Giới thiệu về MPHR',
    heroSubtitle:
      'Công ty Cổ phần Nguồn lực MP – MP Human Resources (MPHR) được thành lập vào ngày 13/11/2017, tiền thân là Trung tâm cung ứng & đào tạo nhân lực MP thuộc Hệ sinh thái MP Group.',
    ctaServices: 'Khám phá dịch vụ MPHR',
    ctaCareers: 'Cơ hội nghề nghiệp',

    overviewEyebrow: 'Tổng quan doanh nghiệp',
    overviewTitle: 'Đối tác giải pháp nhân sự toàn diện & chuyên biệt',
    overviewP1:
      'Với bề dày chuyên môn và sự am hiểu sâu sắc thị trường lao động trong nước lẫn quốc tế, MPHR tự hào là đơn vị cung cấp dịch vụ nhân sự đáng tin cậy cho hàng trăm doanh nghiệp.',
    overviewP2:
      'Chúng tôi hiểu rằng con người luôn đóng vai trò quyết định sự thành bại của một doanh nghiệp. MPHR cam kết mang đến các giải pháp quản trị nhân sự toàn diện, chuyên biệt hóa và hiệu quả nhất — được nghiên cứu, chuẩn hóa và tích hợp công nghệ vào từng quy trình.',
    imageAlt: 'Đội ngũ chuyên viên tư vấn nhân sự MPHR',
    foundedBadge: 'Thành lập 13/11/2017',

    stats: [
      { value: '100+', label: 'Dự án đã thực hiện' },
      { value: '300+', label: 'Nhân sự cho thuê / năm' },
      { value: '3.000+', label: 'Nhân sự cung ứng cho doanh nghiệp' },
      { value: '1.800+', label: 'Nhân sự đang tính lương cho doanh nghiệp' },
    ],

    mvEyebrow: 'Định hướng phát triển',
    mvTitle: 'Sứ mệnh & Tầm nhìn',
    missionTitle: 'Sứ mệnh',
    missionPoints: [
      'Tuân thủ tuyệt đối và luôn lấy uy tín thương hiệu làm kim chỉ nam trong ứng xử dịch vụ.',
      'Các mối quan tâm về vấn đề nhân sự của mỗi doanh nghiệp sẽ trở thành mối quan tâm và nhiệm vụ cần hoàn thành mỗi ngày của chúng tôi.',
      'Đồng hành cùng mỗi cá nhân trong hành trình tìm kiếm và lựa chọn nơi làm việc hạnh phúc nhất.',
    ],
    visionTitle: 'Tầm nhìn',
    visionLead: 'Trong những năm sắp tới, MPHR định hướng:',
    visionStatement:
      'Trở thành Công ty cung cấp giải pháp nhân sự đáng tin cậy hàng đầu tại Việt Nam, là sự lựa chọn đầu tiên của mỗi doanh nghiệp và mỗi cá nhân trong phát triển sự nghiệp.',

    valuesEyebrow: 'Văn hóa tổ chức',
    valuesTitle: 'Giá trị cốt lõi',
    valuesDesc:
      'Kim chỉ nam của mỗi thành viên MPHR trong định hướng và hành động: Trung thực – Tôn trọng – Tin cậy – Đồng cảm – Hạnh phúc.',
    values: [
      {
        title: 'Trung thực',
        description:
          'Minh bạch trong từng cam kết, số liệu và quy trình vận hành; xây dựng niềm tin bền vững với khách hàng, đối tác và người lao động.',
      },
      {
        title: 'Tôn trọng',
        description:
          'Tôn trọng lẫn nhau để cùng nhau phát triển. MP Human Resources cam kết đề cao sự tôn trọng tối đa dành cho khách hàng, tổ chức, đối tác và đồng nghiệp.',
      },
      {
        title: 'Tin cậy',
        description:
          'Đặt hiệu quả công việc và uy tín cam kết lên hàng đầu. Mỗi cá nhân và đội ngũ luôn chủ động chịu trách nhiệm để mang lại kết quả rõ ràng cho từng doanh nghiệp.',
      },
      {
        title: 'Đồng cảm',
        description:
          'Lắng nghe và thấu hiểu sâu sắc bài toán nguồn lực của doanh nghiệp cũng như kỳ vọng phát triển nghề nghiệp của từng ứng viên.',
      },
      {
        title: 'Hạnh phúc',
        description:
          'Kiến tạo môi trường làm việc tích cực, gắn kết và nhân văn — nơi mỗi thành viên được phát huy năng lực và lan tỏa giá trị tốt đẹp.',
      },
    ],
  },
  en: {
    breadcrumbHome: 'Home',
    breadcrumbCurrent: 'About Us',
    eyebrow: 'MP Group Ecosystem',
    heroTitle: 'About MPHR',
    heroSubtitle:
      'MP Human Resources JSC (MPHR) was established on November 13, 2017—originating from the MP Workforce Supply & Training Center under the MP Group ecosystem.',
    ctaServices: 'Explore MPHR Services',
    ctaCareers: 'Career Opportunities',

    overviewEyebrow: 'Company Overview',
    overviewTitle: 'Your Trusted Partner for Comprehensive HR Solutions',
    overviewP1:
      'Backed by deep domain expertise and thorough insight into both domestic and international labor markets, MPHR proudly serves as a trusted HR partner for hundreds of enterprises.',
    overviewP2:
      'We believe people determine the success of every organization. MPHR is committed to delivering tailored, proven, and technology-enabled HR & Training solutions standardized across every operational workflow.',
    imageAlt: 'MPHR HR consulting team',
    foundedBadge: 'Founded Nov 13, 2017',

    stats: [
      { value: '100+', label: 'Projects Delivered' },
      { value: '300+', label: 'Outsourced Staff / Year' },
      { value: '3,000+', label: 'Talent Placed for Enterprises' },
      { value: '1,800+', label: 'Employees on Managed Payroll' },
    ],

    mvEyebrow: 'Strategic Direction',
    mvTitle: 'Mission & Vision',
    missionTitle: 'Our Mission',
    missionPoints: [
      'Maintain strict legal compliance and uphold brand integrity as the guiding principle in every service engagement.',
      'Treat every client’s workforce challenge as our own daily mission and commitment to solve.',
      'Accompany every individual on their journey toward finding their happiest, most fulfilling workplace.',
    ],
    visionTitle: 'Our Vision',
    visionLead: 'In the years ahead, MPHR aspires to:',
    visionStatement:
      'Become Vietnam’s most trusted HR solutions provider—the first choice for every enterprise and every professional in building sustainable growth and careers.',

    valuesEyebrow: 'Organizational Culture',
    valuesTitle: 'Core Values',
    valuesDesc:
      'The guiding compass for every MPHR member in thought and action: Integrity – Respect – Reliability – Empathy – Happiness.',
    values: [
      {
        title: 'Integrity',
        description:
          'Transparency in every commitment, metric, and process—building lasting trust with clients, partners, and employees.',
      },
      {
        title: 'Respect',
        description:
          'Mutual respect drives shared growth. MPHR upholds the highest respect for clients, organizations, partners, and colleagues.',
      },
      {
        title: 'Reliability',
        description:
          'Putting effectiveness and accountability first. Every team member takes ownership to deliver measurable results for each client.',
      },
      {
        title: 'Empathy',
        description:
          'Listening deeply to understand both enterprise workforce challenges and each candidate’s career aspirations.',
      },
      {
        title: 'Happiness',
        description:
          'Fostering a positive, supportive, and human-centric workplace where people thrive and create lasting value.',
      },
    ],
  },
} as const

const valueIcons = [ShieldCheck, Award, CheckCircle2, HeartHandshake, Smile]

export function AboutPageClient() {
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
                href="/tuyen-dung"
                className="inline-flex items-center gap-2 rounded-lg border border-primary-foreground/30 px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
              >
                {t.ctaCareers}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Overview & Stats */}
      <section className="bg-background py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="flex flex-col gap-5 lg:col-span-6">
              <span className="text-sm font-semibold tracking-wide text-brand uppercase">
                {t.overviewEyebrow}
              </span>
              <h2 className="text-3xl leading-tight font-bold tracking-tight text-balance text-primary md:text-4xl">
                {t.overviewTitle}
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground">
                {t.overviewP1}
              </p>
              <p className="text-base leading-relaxed text-muted-foreground">
                {t.overviewP2}
              </p>
            </div>

            <div className="relative lg:col-span-6">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-border shadow-sm">
                <Image
                  src="/images/hero.png"
                  alt={t.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand-soft px-4 py-1.5 text-xs font-semibold text-brand">
                <Sparkles className="size-3.5" aria-hidden="true" />
                {t.foundedBadge}
              </div>
            </div>
          </div>

          {/* 4 Key Numbers */}
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col gap-2 rounded-2xl border border-border bg-secondary/40 p-6 transition-colors hover:border-brand/50"
              >
                <span className="text-3xl font-bold tracking-tight text-brand md:text-4xl">
                  {stat.value}
                </span>
                <span className="text-sm leading-snug font-medium text-primary">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="border-y border-border bg-secondary/40 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            id="su-menh-tam-nhin"
            eyebrow={t.mvEyebrow}
            title={t.mvTitle}
          />

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {/* Mission */}
            <div className="flex flex-col gap-5 rounded-2xl border border-border bg-background p-7 shadow-xs md:p-8">
              <div className="flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-xl bg-brand-soft text-brand">
                  <Target className="size-5" aria-hidden="true" />
                </span>
                <h3 className="text-xl font-bold text-primary">{t.missionTitle}</h3>
              </div>
              <ul className="flex flex-col gap-4">
                {t.missionPoints.map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm leading-relaxed text-foreground md:text-base"
                  >
                    <CheckCircle2
                      className="mt-0.5 size-5 shrink-0 text-brand"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Vision */}
            <div className="flex flex-col justify-between gap-6 rounded-2xl bg-primary p-7 text-primary-foreground shadow-xs md:p-8">
              <div>
                <div className="flex items-center gap-3">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-primary-foreground/15 text-brand">
                    <Compass className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-xl font-bold">{t.visionTitle}</h3>
                </div>
                <p className="mt-5 text-sm font-medium text-primary-foreground/75">
                  {t.visionLead}
                </p>
                <p className="mt-3 text-lg leading-relaxed font-semibold text-balance md:text-xl">
                  {t.visionStatement}
                </p>
              </div>
              <div className="flex items-center gap-2 border-t border-primary-foreground/15 pt-4 text-xs font-medium text-primary-foreground/80">
                <Users className="size-4 text-brand" aria-hidden="true" />
                <span>MP Human Resources JSC (MPHR) — MP Group</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-background py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            id="gia-tri-cot-loi"
            eyebrow={t.valuesEyebrow}
            title={t.valuesTitle}
            description={t.valuesDesc}
          />

          <div className="mt-10 flex flex-wrap justify-center gap-6">
            {t.values.map((val, idx) => {
              const Icon = valueIcons[idx] ?? ShieldCheck
              return (
                <div
                  key={val.title}
                  className="flex w-full flex-col gap-3 rounded-2xl border border-border bg-background p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/60 hover:shadow-md sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
                >
                  <span className="flex size-11 items-center justify-center rounded-xl bg-brand-soft text-brand">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-bold text-primary">{val.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {val.description}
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
