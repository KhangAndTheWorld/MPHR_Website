'use client'

import { uiText, usePayrollData } from '@/lib/i18n'
import { useLanguage } from '@/lib/language-context'
import { ContentHeading } from './content-heading'

export function PayrollAudience() {
  const { payrollAudiences } = usePayrollData()
  const { lang } = useLanguage()
  const t = uiText[lang].payrollSections

  return (
    <section
      id="doi-tuong"
      aria-labelledby="audience-title"
      className="flex flex-col gap-8"
    >
      <ContentHeading
        id="audience-title"
        eyebrow={t.audienceEyebrow}
        title={t.audienceTitle}
        description={t.audienceDescription}
      />

      <ul className="grid gap-4 sm:grid-cols-2">
        {payrollAudiences.map((audience) => {
          const Icon = audience.icon
          return (
            <li
              key={audience.title}
              className="flex items-start gap-4 rounded-2xl bg-secondary p-6"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="font-semibold text-primary">{audience.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {audience.description}
                </p>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
