'use client'

import { uiText, useSiteData } from '@/lib/i18n'
import { useLanguage } from '@/lib/language-context'
import { SectionHeading } from './section-heading'

export function WhyUs() {
  const { reasons } = useSiteData()
  const { lang } = useLanguage()
  const t = uiText[lang].whyUs

  return (
    <section
      id="vi-sao-chon"
      aria-labelledby="why-title"
      className="bg-primary py-20 text-primary-foreground md:py-28"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-14 px-6">
        <SectionHeading
          id="why-title"
          eyebrow={t.eyebrow}
          title={t.title}
          description={t.description}
          inverted
        />

        <ul className="grid gap-px overflow-hidden rounded-2xl border border-primary-foreground/15 bg-primary-foreground/15 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason) => {
            const Icon = reason.icon
            return (
              <li key={reason.title} className="flex flex-col gap-5 bg-primary p-8">
                <Icon className="size-8 text-brand" aria-hidden="true" />
                <div className="flex flex-col gap-2">
                  <h3 className="text-lg font-semibold text-balance">
                    {reason.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-primary-foreground/75">
                    {reason.description}
                  </p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
