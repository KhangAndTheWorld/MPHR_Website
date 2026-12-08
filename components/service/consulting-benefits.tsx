'use client'

import { uiText, useSiteData } from '@/lib/i18n'
import { useLanguage } from '@/lib/language-context'
import { ContentHeading } from './content-heading'

export function ConsultingBenefits() {
  const { consultingBenefits } = useSiteData()
  const { lang } = useLanguage()
  const t = uiText[lang].consultingSections

  return (
    <section
      id="loi-ich"
      aria-labelledby="consulting-benefits-title"
      className="flex flex-col gap-8"
    >
      <ContentHeading
        id="consulting-benefits-title"
        eyebrow={t.benefitsEyebrow}
        title={t.benefitsTitle}
        description={t.benefitsDescription}
      />

      <ul className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
        {consultingBenefits.map((item) => {
          const Icon = item.icon
          return (
            <li key={item.title} className="flex flex-col gap-4 bg-card p-6">
              <Icon className="size-6 text-brand" aria-hidden="true" />
              <div className="flex flex-col gap-1.5">
                <h3 className="font-semibold text-card-foreground">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
