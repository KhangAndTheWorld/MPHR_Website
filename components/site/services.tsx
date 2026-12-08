'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { uiText, useSiteData } from '@/lib/i18n'
import { useLanguage } from '@/lib/language-context'
import { cn } from '@/lib/utils'
import { SectionHeading } from './section-heading'

export function Services() {
  const { services } = useSiteData()
  const { lang } = useLanguage()
  const t = uiText[lang].servicesSection

  return (
    <section
      id="dich-vu"
      aria-labelledby="services-title"
      className="bg-background py-20 md:py-28"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-6">
        <SectionHeading
          id="services-title"
          eyebrow={t.eyebrow}
          title={t.title}
          description={t.description}
        />

        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <li key={service.href + service.title}>
                <Link
                  href={service.href === '/#dich-vu' ? '#lien-he' : service.href}
                  className={cn(
                    'group flex h-full flex-col gap-5 rounded-2xl border p-7 transition-all hover:-translate-y-1 hover:shadow-lg',
                    service.featured
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-card text-card-foreground hover:border-brand',
                  )}
                >
                  <div className="flex items-start justify-between">
                    <span
                      className={cn(
                        'flex size-12 items-center justify-center rounded-xl',
                        service.featured
                          ? 'bg-brand text-brand-foreground'
                          : 'bg-brand-soft text-brand',
                      )}
                    >
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                    {service.featured && (
                      <span className="rounded-full border border-primary-foreground/30 px-2.5 py-1 text-xs font-medium">
                        {t.productBadge}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col gap-3">
                    <h3 className="text-lg font-semibold text-balance">
                      {service.title}
                    </h3>
                    <p
                      className={cn(
                        'text-sm leading-relaxed',
                        service.featured
                          ? 'text-primary-foreground/80'
                          : 'text-muted-foreground',
                      )}
                    >
                      {service.description}
                    </p>
                  </div>
                  <span
                    className={cn(
                      'inline-flex items-center gap-2 text-sm font-semibold',
                      service.featured ? 'text-primary-foreground' : 'text-primary',
                    )}
                  >
                    {service.featured ? t.tryFree : t.learnMore}
                    <ArrowRight
                      className="size-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
