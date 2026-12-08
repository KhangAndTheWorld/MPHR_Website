'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Check, ChevronRight, Phone } from 'lucide-react'
import { uiText } from '@/lib/i18n'
import { useLanguage } from '@/lib/language-context'
import { contact } from '@/lib/site-data'
import {
  consultingHeroEn,
  recruitmentHeroEn,
  researchHeroEn,
  staffingHeroEn,
} from '@/lib/site-data-en'
import { cn } from '@/lib/utils'

const defaultAssurances = [
  'Phản hồi trong 24 giờ',
  'Bảo mật dữ liệu nhân sự',
  'Tuân thủ pháp luật lao động',
]

const defaultAssurancesEn = [
  'Response within 24 hours',
  'HR data confidentiality',
  'Full labor law compliance',
]

export type ServiceHeroVariant = 'style1' | 'style2'
export type ServiceKey =
  | 'payroll'
  | 'staffing'
  | 'recruitment'
  | 'consulting'
  | 'research'

export type ServiceHeroProps = {
  serviceKey?: ServiceKey
  variant?: ServiceHeroVariant
  breadcrumbLabel?: string
  eyebrow?: string
  title?: string
  description?: string
  assurances?: string[]
  image?: string
  imageAlt?: string
  videoUrl?: string
  videoTitle?: string
  badgeValue?: string
  badgeUnit?: string
  badgeEyebrow?: string
  badgeTitle?: string
}

function HeroBreadcrumb({
  label,
  homeLabel,
  servicesLabel,
  ariaLabel,
  inverted = false,
}: {
  label: string
  homeLabel: string
  servicesLabel: string
  ariaLabel: string
  inverted?: boolean
}) {
  return (
    <nav aria-label={ariaLabel}>
      <ol
        className={cn(
          'flex flex-wrap items-center gap-1.5 text-sm',
          inverted ? 'text-primary-foreground/70' : 'text-muted-foreground',
        )}
      >
        <li>
          <Link
            href="/"
            className={
              inverted ? 'hover:text-primary-foreground' : 'hover:text-primary'
            }
          >
            {homeLabel}
          </Link>
        </li>
        <ChevronRight className="size-3.5" aria-hidden="true" />
        <li>
          <Link
            href="/#dich-vu"
            className={
              inverted ? 'hover:text-primary-foreground' : 'hover:text-primary'
            }
          >
            {servicesLabel}
          </Link>
        </li>
        <ChevronRight className="size-3.5" aria-hidden="true" />
        <li
          aria-current="page"
          className={cn(
            'font-medium',
            inverted ? 'text-primary-foreground' : 'text-foreground',
          )}
        >
          {label}
        </li>
      </ol>
    </nav>
  )
}

function HeroActions({
  ctaLabel,
  inverted = false,
}: {
  ctaLabel: string
  inverted?: boolean
}) {
  return (
    <div className="flex flex-wrap gap-3">
      <a
        href="#lien-he"
        className={cn(
          'inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold transition-opacity hover:opacity-90',
          inverted
            ? 'bg-brand text-brand-foreground'
            : 'bg-primary text-primary-foreground',
        )}
      >
        {ctaLabel}
        <ArrowRight className="size-4" aria-hidden="true" />
      </a>
      <a
        href={contact.hotlineHref}
        className={cn(
          'inline-flex items-center gap-2 rounded-lg border px-5 py-3 text-sm font-semibold transition-colors',
          inverted
            ? 'border-primary-foreground/25 bg-primary-foreground/10 text-primary-foreground hover:border-brand hover:text-brand'
            : 'border-border bg-background text-foreground hover:border-brand hover:text-brand',
        )}
      >
        <Phone className="size-4" aria-hidden="true" />
        {contact.hotline}
      </a>
    </div>
  )
}

function HeroCopy({
  eyebrow,
  title,
  description,
  inverted = false,
}: {
  eyebrow: string
  title: string
  description: string
  inverted?: boolean
}) {
  return (
    <div className="flex flex-col gap-4">
      <span
        className={cn(
          'inline-flex w-fit items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium',
          inverted
            ? 'border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground'
            : 'border-border bg-background text-muted-foreground',
        )}
      >
        <span className="size-1.5 rounded-full bg-brand" aria-hidden="true" />
        {eyebrow}
      </span>
      <h1
        id="service-title"
        className={cn(
          'text-3xl leading-tight font-bold tracking-tight text-balance md:text-4xl lg:text-[2.625rem]',
          inverted ? 'text-primary-foreground' : 'text-primary',
        )}
      >
        {title}
      </h1>
      <p
        className={cn(
          'max-w-2xl text-base leading-relaxed text-pretty md:text-lg',
          inverted ? 'text-primary-foreground/80' : 'text-muted-foreground',
        )}
      >
        {description}
      </p>
    </div>
  )
}

function BadgeChip({
  unit,
  value,
  eyebrow,
  title,
  tone = 'soft',
}: {
  unit: string
  value: string
  eyebrow: string
  title: string
  tone?: 'soft' | 'navy'
}) {
  return (
    <div className="flex items-center gap-3.5">
      <span
        className={cn(
          'flex h-11 min-w-12 shrink-0 flex-col items-center justify-center rounded-lg px-2.5',
          tone === 'navy'
            ? 'bg-primary text-primary-foreground'
            : 'bg-brand-soft text-brand',
        )}
      >
        <span
          className={cn(
            'text-[10px] leading-none font-medium uppercase',
            tone === 'navy' && 'text-brand',
          )}
        >
          {unit}
        </span>
        <span className="text-sm leading-tight font-bold">{value}</span>
      </span>
      <div className="flex flex-col">
        <span className="text-xs font-semibold text-brand">{eyebrow}</span>
        <span className="text-sm font-semibold text-primary">{title}</span>
      </div>
    </div>
  )
}

function getYoutubeEmbedUrl(url: string): string | null {
  try {
    const parsed = new URL(url)
    const host = parsed.hostname.replace(/^www\./, '')
    let videoId: string | null = null

    if (host === 'youtu.be') {
      videoId = parsed.pathname.slice(1).split('/')[0] || null
    } else if (host === 'youtube.com' || host === 'm.youtube.com') {
      if (parsed.pathname === '/watch') {
        videoId = parsed.searchParams.get('v')
      } else if (
        parsed.pathname.startsWith('/embed/') ||
        parsed.pathname.startsWith('/shorts/')
      ) {
        videoId = parsed.pathname.split('/')[2] || null
      }
    }

    return videoId ? `https://www.youtube.com/embed/${videoId}?rel=0` : null
  } catch {
    return null
  }
}

function HeroMedia({
  image,
  imageAlt,
  videoUrl,
  videoTitle,
  inverted = false,
}: {
  image: string
  imageAlt: string
  videoUrl?: string
  videoTitle: string
  inverted?: boolean
}) {
  const embedUrl = videoUrl ? getYoutubeEmbedUrl(videoUrl) : null

  return (
    <div className="lg:col-span-5">
      <div
        className={cn(
          'relative overflow-hidden rounded-2xl border',
          inverted
            ? 'border-primary-foreground/15'
            : 'border-border bg-card shadow-sm',
          embedUrl ? 'aspect-video bg-foreground' : 'aspect-[16/10]',
        )}
      >
        {embedUrl ? (
          <iframe
            src={embedUrl}
            title={videoTitle}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="size-full border-0"
          />
        ) : (
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority
            sizes="(min-width: 1024px) 42vw, 100vw"
            className="object-cover"
          />
        )}
      </div>
    </div>
  )
}

export function ServiceHero({
  serviceKey = 'payroll',
  variant = 'style1',
  breadcrumbLabel = 'Quản lý & chi hộ tiền lương',
  eyebrow = 'Payroll Service',
  title = 'Quản lý & chi hộ tiền lương, chính sách nhân sự',
  description = 'Xu hướng outsource mới tại Việt Nam: MPHR đảm nhận toàn bộ tiền lương, bảo hiểm và thuế TNCN — giúp doanh nghiệp tiết kiệm chi phí nhân sự mà vận hành vẫn trơn tru, đúng hạn và minh bạch.',
  assurances = defaultAssurances,
  image = '/images/service-payroll.png',
  imageAlt = 'Chuyên viên tiền lương MPHR rà soát bảng lương trên màn hình máy tính',
  videoUrl,
  videoTitle,
  badgeValue = '10',
  badgeUnit = 'Ngày',
  badgeEyebrow = 'Chu kỳ hằng tháng',
  badgeTitle = 'Lương chi trả đúng hạn',
}: ServiceHeroProps) {
  const { lang } = useLanguage()
  const t = uiText[lang].serviceCommon

  const enHeroMap = {
    payroll: {
      breadcrumbLabel: 'Payroll Management & Disbursement',
      eyebrow: 'Payroll Service',
      title: 'Payroll Management, Disbursement & HR Policy Administration',
      description:
        'A modern outsourcing standard in Vietnam: MPHR handles end-to-end payroll, social insurance, and PIT — helping your enterprise reduce HR overhead while keeping operations smooth, timely, and transparent.',
      assurances: defaultAssurancesEn,
      imageAlt:
        'MPHR payroll specialist reviewing salary sheets on a computer screen',
      badgeValue: '10th',
      badgeUnit: 'Day',
      badgeEyebrow: 'Monthly cycle',
      badgeTitle: 'On-time salary payout',
    },
    staffing: staffingHeroEn,
    recruitment: recruitmentHeroEn,
    consulting: consultingHeroEn,
    research: researchHeroEn,
  }

  const resolved =
    lang === 'en'
      ? {
          breadcrumbLabel: enHeroMap[serviceKey].breadcrumbLabel,
          eyebrow: enHeroMap[serviceKey].eyebrow,
          title: enHeroMap[serviceKey].title,
          description: enHeroMap[serviceKey].description,
          assurances: enHeroMap[serviceKey].assurances,
          imageAlt: enHeroMap[serviceKey].imageAlt,
          badgeValue: enHeroMap[serviceKey].badgeValue,
          badgeUnit: enHeroMap[serviceKey].badgeUnit,
          badgeEyebrow: enHeroMap[serviceKey].badgeEyebrow,
          badgeTitle: enHeroMap[serviceKey].badgeTitle,
        }
      : {
          breadcrumbLabel,
          eyebrow,
          title,
          description,
          assurances,
          imageAlt,
          badgeValue,
          badgeUnit,
          badgeEyebrow,
          badgeTitle,
        }

  const ctaLabel = lang === 'en' ? 'Get a Quote' : 'Nhận báo giá'
  const mediaTitle = videoTitle ?? resolved.title

  if (variant === 'style2') {
    return (
      <section aria-labelledby="service-title" className="border-b border-border">
        <div className="bg-primary text-primary-foreground">
          <div className="mx-auto flex max-w-7xl flex-col gap-7 px-6 pt-7 pb-10 md:pb-12">
            <HeroBreadcrumb
              label={resolved.breadcrumbLabel}
              homeLabel={t.home}
              servicesLabel={t.services}
              ariaLabel={t.breadcrumbAria}
              inverted
            />

            <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="flex flex-col gap-5 lg:col-span-7">
                <HeroCopy
                  eyebrow={resolved.eyebrow}
                  title={resolved.title}
                  description={resolved.description}
                  inverted
                />
                <HeroActions ctaLabel={ctaLabel} inverted />
              </div>

              <HeroMedia
                image={image}
                imageAlt={resolved.imageAlt}
                videoUrl={videoUrl}
                videoTitle={mediaTitle}
                inverted
              />
            </div>
          </div>
        </div>

        <div className="bg-secondary">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-4 md:flex-row md:items-center md:justify-between">
            <BadgeChip
              unit={resolved.badgeUnit}
              value={resolved.badgeValue}
              eyebrow={resolved.badgeEyebrow}
              title={resolved.badgeTitle}
              tone="soft"
            />
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {resolved.assurances.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-sm text-foreground"
                >
                  <Check
                    className="size-4 shrink-0 text-brand"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section
      aria-labelledby="service-title"
      className="border-b border-border bg-secondary"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 pt-7 pb-12 md:pb-14">
        <HeroBreadcrumb
          label={resolved.breadcrumbLabel}
          homeLabel={t.home}
          servicesLabel={t.services}
          ariaLabel={t.breadcrumbAria}
        />

        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col gap-5 lg:col-span-7">
            <HeroCopy
              eyebrow={resolved.eyebrow}
              title={resolved.title}
              description={resolved.description}
            />
            <HeroActions ctaLabel={ctaLabel} />
          </div>

          <HeroMedia
            image={image}
            imageAlt={resolved.imageAlt}
            videoUrl={videoUrl}
            videoTitle={mediaTitle}
          />
        </div>

        <div className="grid items-center gap-5 rounded-2xl border border-border bg-background p-4 md:p-5 lg:grid-cols-12">
          <div className="lg:col-span-4 lg:border-r lg:border-border lg:pr-5">
            <BadgeChip
              unit={resolved.badgeUnit}
              value={resolved.badgeValue}
              eyebrow={resolved.badgeEyebrow}
              title={resolved.badgeTitle}
              tone="navy"
            />
          </div>

          <ul className="grid gap-3 sm:grid-cols-3 lg:col-span-8">
            {resolved.assurances.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 text-sm text-foreground"
              >
                <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                  <Check className="size-3.5" aria-hidden="true" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
