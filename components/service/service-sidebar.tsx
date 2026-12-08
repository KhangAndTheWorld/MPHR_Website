'use client'

import Link from 'next/link'
import { ArrowRight, Mail, Phone } from 'lucide-react'
import { useSiteData } from '@/lib/i18n'
import { useLanguage } from '@/lib/language-context'
import { payrollToc } from '@/lib/payroll-data'
import { payrollTocEn } from '@/lib/payroll-data-en'
import type { TocItem } from '@/lib/site-data'
import {
  consultingTocEn,
  recruitmentTocEn,
  researchTocEn,
  staffingTocEn,
} from '@/lib/site-data-en'
import { cn } from '@/lib/utils'

export type ServiceSidebarProps = {
  currentHref?: string
  toc?: TocItem[]
  ctaTitle?: string
  ctaEmailSubject?: string
}

const enSidebarConfig: Record<
  string,
  { toc: TocItem[]; ctaTitle: string; ctaEmailSubject: string }
> = {
  '/dich-vu/quan-ly-chi-ho-tien-luong': {
    toc: payrollTocEn,
    ctaTitle: 'Get a tailored Payroll plan within 24 hours',
    ctaEmailSubject: 'Payroll Service Consultation',
  },
  '/dich-vu/cho-thue-nhan-luc': {
    toc: staffingTocEn,
    ctaTitle: 'Get a tailored Staffing plan within 24 hours',
    ctaEmailSubject: 'Staffing & Labor Outsourcing Consultation',
  },
  '/dich-vu/tuyen-dung-nhan-su': {
    toc: recruitmentTocEn,
    ctaTitle: 'Get a tailored Recruitment plan within 24 hours',
    ctaEmailSubject: 'Recruitment Outsourcing Consultation',
  },
  '/dich-vu/tu-van-giai-phap-nhan-su': {
    toc: consultingTocEn,
    ctaTitle: 'Get a tailored HR Consulting plan',
    ctaEmailSubject: 'HR Solutions Consulting Inquiry',
  },
  '/dich-vu/khao-sat-nghien-cuu-thi-truong': {
    toc: researchTocEn,
    ctaTitle: 'Get a tailored Survey plan within 24 hours',
    ctaEmailSubject: 'Survey & Market Research Consultation',
  },
}

export function ServiceSidebar({
  currentHref = '/dich-vu/quan-ly-chi-ho-tien-luong',
  toc = payrollToc,
  ctaTitle = 'Nhận phương án Payroll phù hợp trong 24 giờ',
  ctaEmailSubject = 'Tư vấn dịch vụ Payroll',
}: ServiceSidebarProps) {
  const { contact, services } = useSiteData()
  const { lang } = useLanguage()

  const enCfg = enSidebarConfig[currentHref]
  const resolvedToc = lang === 'en' && enCfg ? enCfg.toc : toc
  const resolvedCtaTitle = lang === 'en' && enCfg ? enCfg.ctaTitle : ctaTitle
  const resolvedSubject =
    lang === 'en' && enCfg ? enCfg.ctaEmailSubject : ctaEmailSubject

  return (
    <aside className="flex flex-col gap-6 lg:sticky lg:top-36">
      <nav
        aria-label={lang === 'en' ? 'Table of contents' : 'Mục lục'}
        className="hidden flex-col gap-3 rounded-2xl border border-border p-5 lg:flex"
      >
        <span className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          {lang === 'en' ? 'On this page' : 'Nội dung'}
        </span>
        <ol className="flex flex-col gap-1 border-l border-border">
          {resolvedToc.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-sm text-muted-foreground transition-colors hover:border-brand hover:text-primary"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="flex flex-col gap-5 rounded-2xl bg-primary p-6 text-primary-foreground">
        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-semibold tracking-wide text-brand uppercase">
            {lang === 'en' ? 'Free consultation' : 'Tư vấn miễn phí'}
          </span>
          <p className="text-lg leading-snug font-semibold text-balance">
            {resolvedCtaTitle}
          </p>
        </div>
        <a
          href={contact.hotlineHref}
          className="flex items-center justify-center gap-2 rounded-lg bg-brand py-3 text-sm font-semibold text-brand-foreground transition-opacity hover:opacity-90"
        >
          <Phone className="size-4" aria-hidden="true" />
          {contact.hotline}
        </a>
        <a
          href={`mailto:${contact.email}?subject=${encodeURIComponent(resolvedSubject)}`}
          className="flex items-center justify-center gap-2 text-sm text-primary-foreground/80 hover:text-primary-foreground"
        >
          <Mail className="size-4" aria-hidden="true" />
          {contact.email}
        </a>
      </div>

      <nav
        aria-label={lang === 'en' ? 'Other services' : 'Dịch vụ khác'}
        className="flex flex-col gap-3 rounded-2xl border border-border p-5"
      >
        <span className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          {lang === 'en' ? 'Enterprise services' : 'Dịch vụ doanh nghiệp'}
        </span>
        <ul className="flex flex-col">
          {services.map((service) => {
            const isCurrent = service.href === currentHref
            return (
              <li key={service.href + service.title}>
                <Link
                  href={service.href}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={cn(
                    'group flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors',
                    isCurrent
                      ? 'bg-brand-soft font-semibold text-brand'
                      : 'text-foreground hover:bg-secondary',
                  )}
                >
                  {service.title}
                  <ArrowRight
                    className={cn(
                      'size-4 shrink-0 transition-transform group-hover:translate-x-0.5',
                      isCurrent ? 'text-brand' : 'text-muted-foreground',
                    )}
                    aria-hidden="true"
                  />
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </aside>
  )
}
