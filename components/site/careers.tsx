'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { uiText } from '@/lib/i18n'
import { useLanguage } from '@/lib/language-context'

export function Careers() {
  const { lang } = useLanguage()
  const t = uiText[lang].careers

  return (
    <section
      id="tuyen-dung"
      aria-labelledby="careers-title"
      className="bg-background py-20 md:py-28"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border">
          <Image
            src="/images/careers.png"
            alt={t.imageAlt}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col gap-6">
          <span className="text-sm font-semibold tracking-wide text-brand uppercase">
            {t.eyebrow}
          </span>
          <h2
            id="careers-title"
            className="text-3xl leading-tight font-bold tracking-tight text-balance text-primary md:text-4xl"
          >
            {t.title}
          </h2>
          <p className="text-base leading-relaxed text-pretty text-muted-foreground">
            {t.p1}
          </p>
          <p className="text-base leading-relaxed text-pretty text-muted-foreground">
            {t.p2}
          </p>
          <div className="flex flex-col gap-3 pt-2 sm:flex-row">
            <Link
              href="/tuyen-dung"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand px-6 py-3.5 text-sm font-semibold text-brand-foreground transition-opacity hover:opacity-90"
            >
              {t.findJob}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <a
              href="#lien-he"
              className="inline-flex items-center justify-center rounded-lg border border-border px-6 py-3.5 text-sm font-semibold text-foreground transition-colors hover:border-primary"
            >
              {t.sendCv}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
