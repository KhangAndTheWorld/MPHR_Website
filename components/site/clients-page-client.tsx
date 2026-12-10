'use client'

import Link from 'next/link'
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronRight,
  Globe2,
  Handshake,
} from 'lucide-react'
import { Clients } from '@/components/site/clients'
import { SectionHeading } from '@/components/site/section-heading'
import { useLanguage } from '@/lib/language-context'

const copy = {
  vi: {
    breadcrumbHome: 'Trang chủ',
    breadcrumbCurrent: 'Khách hàng & Đối tác',
    eyebrow: 'Niềm tin doanh nghiệp',
    heroTitle: 'Khách hàng và Đối tác',
    heroSubtitle:
      'Với kinh nghiệm lâu năm trong lĩnh vực nhân sự, MP Human Resources đã nhanh chóng phát triển và trở thành một trong những đơn vị hàng đầu tại Việt Nam chuyên cung ứng các giải pháp nhân lực chuyên biệt chất lượng.',
    ctaServices: 'Xem các dịch vụ',
    ctaContact: 'Liên hệ hợp tác',

    partnersEyebrow: 'Đối tác tiêu biểu',
    partnersTitle: 'Đồng hành cùng các doanh nghiệp & tập đoàn hàng đầu',
    partnersDesc:
      'MPHR đã và đang cung cấp dịch vụ nhân sự cho đa số các công ty, tổ chức lớn trong và ngoài nước đang hoạt động tại Việt Nam.',
    featuredClients: [
      'Acecook Việt Nam',
      'Be Group',
      'BeFinancial',
      'EVN',
      'TPBank',
      'Panasonic',
      'Kangaroo',
      'Daikin',
      'Toyota',
      'Ford Việt Nam',
      'JACCS',
    ],

    industriesEyebrow: 'Đa dạng ngành nghề',
    industriesTitle: 'Lĩnh vực khách hàng tin tưởng sử dụng dịch vụ',
    industriesDesc:
      'Sự tin tưởng sử dụng dịch vụ của khách hàng tại nhiều lĩnh vực chính là phần thưởng quý giá nhất đối với Tập thể cán bộ nhân viên Công ty Cổ phần Nguồn lực MP.',
    industries: [
      'FMCG (Tiêu dùng nhanh)',
      'Tài chính',
      'Sản xuất & Công nghiệp',
      'Xây dựng',
      'Giáo dục & Đào tạo',
      'Công nghệ thông tin',
      'Dược phẩm & Y tế',
      'Ngân hàng',
      'Bán lẻ & Thương mại',
    ],
  },
  en: {
    breadcrumbHome: 'Home',
    breadcrumbCurrent: 'Clients & Partners',
    eyebrow: 'Enterprise Trust',
    heroTitle: 'Clients & Partners',
    heroSubtitle:
      'With years of experience in human resources, MP Human Resources has grown into one of Vietnam’s leading providers of specialized, high-quality workforce solutions.',
    ctaServices: 'Explore Services',
    ctaContact: 'Partner With Us',

    partnersEyebrow: 'Featured Partners',
    partnersTitle: 'Trusted by Leading Domestic & Global Enterprises',
    partnersDesc:
      'MPHR delivers tailored HR services for major domestic and international organizations operating across Vietnam.',
    featuredClients: [
      'Acecook Vietnam',
      'Be Group',
      'BeFinancial',
      'EVN',
      'TPBank',
      'Panasonic',
      'Kangaroo',
      'Daikin',
      'Toyota',
      'Ford Vietnam',
      'JACCS',
    ],

    industriesEyebrow: 'Industry Coverage',
    industriesTitle: 'Sectors We Serve',
    industriesDesc:
      'The continued trust of clients across diverse industries is the greatest reward for every member of MP Human Resources JSC.',
    industries: [
      'FMCG',
      'Finance',
      'Manufacturing',
      'Construction',
      'Education & Training',
      'Information Technology',
      'Pharmaceuticals & Healthcare',
      'Banking',
      'Retail & Commerce',
    ],
  },
} as const

export function ClientsPageClient() {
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
              <a
                href="#lien-he"
                className="inline-flex items-center gap-2 rounded-lg border border-primary-foreground/30 px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
              >
                {t.ctaContact}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Reuse Homepage Logo Marquee */}
      <Clients />

      {/* Featured Clients & Industries */}
      <section className="bg-secondary/40 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            id="doi-tac-tieu-bieu"
            eyebrow={t.partnersEyebrow}
            title={t.partnersTitle}
            description={t.partnersDesc}
          />

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {/* Featured Enterprises */}
            <div className="flex flex-col gap-5 rounded-2xl border border-border bg-background p-7 shadow-xs md:p-8">
              <div className="flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-xl bg-brand-soft text-brand">
                  <Handshake className="size-5" aria-hidden="true" />
                </span>
                <h3 className="text-xl font-bold text-primary">{t.partnersEyebrow}</h3>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {t.featuredClients.map((name) => (
                  <span
                    key={name}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/60 px-3.5 py-1.5 text-sm font-medium text-foreground"
                  >
                    <Building2 className="size-3.5 text-brand" aria-hidden="true" />
                    {name}
                  </span>
                ))}
              </div>
            </div>

            {/* Industries Served */}
            <div className="flex flex-col gap-5 rounded-2xl border border-border bg-background p-7 shadow-xs md:p-8">
              <div className="flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-xl bg-brand-soft text-brand">
                  <Globe2 className="size-5" aria-hidden="true" />
                </span>
                <h3 className="text-xl font-bold text-primary">{t.industriesTitle}</h3>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {t.industriesDesc}
              </p>
              <ul className="grid gap-2.5 sm:grid-cols-2">
                {t.industries.map((ind) => (
                  <li
                    key={ind}
                    className="flex items-center gap-2 text-sm font-medium text-foreground"
                  >
                    <CheckCircle2
                      className="size-4 shrink-0 text-brand"
                      aria-hidden="true"
                    />
                    <span>{ind}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
