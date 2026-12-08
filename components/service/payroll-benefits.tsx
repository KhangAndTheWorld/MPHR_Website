'use client'

import { uiText, usePayrollData } from '@/lib/i18n'
import { useLanguage } from '@/lib/language-context'
import { ContentHeading } from './content-heading'

export function PayrollBenefits() {
  const { payrollBenefits } = usePayrollData()
  const { lang } = useLanguage()
  const t = uiText[lang].payrollSections

  return (
    <section
      id="gia-tri"
      aria-labelledby="benefits-title"
      className="flex flex-col gap-8"
    >
      <ContentHeading
        id="benefits-title"
        eyebrow={t.benefitsEyebrow}
        title={t.benefitsTitle}
        description={t.benefitsDescription}
      />

      <ul className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 xl:grid-cols-3">
        {payrollBenefits.map((benefit) => {
          const Icon = benefit.icon
          return (
            <li key={benefit.title} className="flex flex-col gap-4 bg-card p-6">
              <Icon className="size-6 text-brand" aria-hidden="true" />
              <div className="flex flex-col gap-1.5">
                <h3 className="font-semibold text-card-foreground">
                  {benefit.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {benefit.description}
                </p>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
