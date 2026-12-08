'use client'

import Image from 'next/image'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { uiText } from '@/lib/i18n'
import { useLanguage } from '@/lib/language-context'

export function Hero() {
  const { lang } = useLanguage()
  const t = uiText[lang].hero

  return (
    <section
      id="gioi-thieu"
      className="relative overflow-hidden bg-secondary"
      aria-labelledby="hero-title"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 md:py-24 lg:grid-cols-12 lg:gap-16">
        <div className="flex flex-col gap-8 lg:col-span-6">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground">
            <span className="size-1.5 rounded-full bg-brand" aria-hidden="true" />
            {t.badge}
          </span>

          <div className="flex flex-col gap-5">
            <h1
              id="hero-title"
              className="text-4xl leading-tight font-bold tracking-tight text-balance text-primary md:text-5xl lg:text-6xl"
            >
              {t.titleStart}{' '}
              <span className="text-brand">{t.titleHighlight}</span>
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-pretty text-muted-foreground md:text-lg">
              {t.description}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="#lien-he"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              {t.primaryCta}
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href="#dich-vu"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-background px-6 py-3.5 text-sm font-semibold text-foreground transition-colors hover:border-primary"
            >
              {t.secondaryCta}
            </a>
          </div>

          <ul className="flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:flex-wrap sm:gap-x-6">
            {t.highlights.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 text-sm text-foreground"
              >
                <span className="flex size-5 items-center justify-center rounded-full bg-brand-soft text-brand">
                  <Check className="size-3" aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative lg:col-span-6">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border shadow-xl">
            <Image
              src="/images/hero.png"
              alt={t.imageAlt}
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>

          <a
            href="#dich-vu"
            className="group absolute -bottom-6 left-4 flex max-w-xs items-center gap-4 rounded-xl border border-border bg-background p-4 shadow-lg transition-transform hover:-translate-y-0.5 md:-left-8"
          >
            <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary text-xs font-bold text-primary-foreground">
              360
            </span>
            <span className="flex flex-col">
              <span className="text-xs font-medium text-brand">
                {t.cardTag}
              </span>
              <span className="text-sm font-semibold text-foreground">
                {t.cardTitle}
              </span>
            </span>
            <ArrowUpRight
              className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-brand"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  )
}
