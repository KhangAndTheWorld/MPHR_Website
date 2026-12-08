'use client'

import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { uiText, usePayrollData } from '@/lib/i18n'
import { useLanguage } from '@/lib/language-context'
import { ContentHeading } from './content-heading'

export function RelatedArticles() {
  const { relatedArticles } = usePayrollData()
  const { lang } = useLanguage()
  const t = uiText[lang].payrollSections

  return (
    <section
      id="bai-viet"
      aria-labelledby="related-title"
      className="flex flex-col gap-6"
    >
      <ContentHeading
        id="related-title"
        eyebrow={t.articlesEyebrow}
        title={t.articlesTitle}
      />
      <ul className="flex flex-col divide-y divide-border rounded-2xl border border-border">
        {relatedArticles.map((title) => (
          <li key={title}>
            <Link
              href="/#tin-tuc"
              className="group flex items-center justify-between gap-4 px-5 py-4 text-sm font-medium text-foreground transition-colors hover:bg-secondary hover:text-primary"
            >
              {title}
              <ArrowUpRight
                className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand"
                aria-hidden="true"
              />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
