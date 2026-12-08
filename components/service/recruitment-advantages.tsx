'use client'

import { uiText, useSiteData } from '@/lib/i18n'
import { useLanguage } from '@/lib/language-context'
import { ContentHeading } from './content-heading'

export function RecruitmentAdvantages() {
  const { recruitmentAdvantages } = useSiteData()
  const { lang } = useLanguage()
  const t = uiText[lang].recruitmentSections

  return (
    <section
      id="tai-sao-chon"
      aria-labelledby="recruitment-advantages-title"
      className="flex flex-col gap-8"
    >
      <ContentHeading
        id="recruitment-advantages-title"
        eyebrow={t.advantagesEyebrow}
        title={t.advantagesTitle}
        description={t.advantagesDescription}
      />

      <ul className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 xl:grid-cols-3">
        {recruitmentAdvantages.map((item) => {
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
