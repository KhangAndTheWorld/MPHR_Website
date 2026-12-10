'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { uiText, useSiteData } from '@/lib/i18n'
import { useLanguage } from '@/lib/language-context'
import { SectionHeading } from './section-heading'

export function News() {
  const { articles } = useSiteData()
  const { lang } = useLanguage()
  const t = uiText[lang].news

  return (
    <section
      id="tin-tuc"
      aria-labelledby="news-title"
      className="bg-secondary py-20 md:py-28"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-6">
        <SectionHeading
          id="news-title"
          eyebrow={t.eyebrow}
          title={t.title}
          description={t.description}
        />

        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <li key={article.title}>
              <Link
                href="/blog-nhan-su"
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-shadow hover:shadow-lg"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={article.image}
                    alt={article.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-3 p-6">
                  <span className="w-fit rounded-full bg-brand-soft px-2.5 py-1 text-xs font-semibold text-brand">
                    {article.category}
                  </span>
                  <h3 className="text-lg leading-snug font-semibold text-balance text-card-foreground transition-colors group-hover:text-primary">
                    {article.title}
                  </h3>
                  <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                    {article.excerpt}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-2 text-sm font-semibold text-primary">
                    {t.readMore}
                    <ArrowRight
                      className="size-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="/tin-tuc"
          className="inline-flex w-fit items-center gap-2 self-center rounded-lg border border-border bg-background px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary"
        >
          {t.viewAll}
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}
