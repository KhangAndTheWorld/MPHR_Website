'use client'

import { Check } from 'lucide-react'
import { uiText, useSiteData } from '@/lib/i18n'
import { useLanguage } from '@/lib/language-context'
import { ContentHeading } from './content-heading'

export function ConsultingReasons() {
  const { consultingOverviewNote, consultingReasons } = useSiteData()
  const { lang } = useLanguage()
  const t = uiText[lang].consultingSections

  return (
    <section
      id="ly-do-chon"
      aria-labelledby="consulting-reasons-title"
      className="flex flex-col gap-8"
    >
      <ContentHeading
        id="consulting-reasons-title"
        eyebrow={t.reasonsEyebrow}
        title={t.reasonsTitle}
        description={t.reasonsDescription}
      />

      <ul className="grid gap-3 sm:grid-cols-2">
        {consultingReasons.map((reason, index) => {
          const isLastOdd =
            consultingReasons.length % 2 === 1 &&
            index === consultingReasons.length - 1
          return (
            <li
              key={reason}
              className={`flex items-start gap-3.5 rounded-2xl border border-border bg-card p-5 ${
                isLastOdd ? 'sm:col-span-2' : ''
              }`}
            >
              <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                <Check className="size-3.5" aria-hidden="true" />
              </span>
              <span className="text-sm leading-relaxed text-card-foreground">
                <span className="sr-only">
                  {lang === 'en' ? `Reason ${index + 1}: ` : `Lý do ${index + 1}: `}
                </span>
                {reason}
              </span>
            </li>
          )
        })}
      </ul>

      <div className="flex flex-col gap-6 rounded-2xl bg-primary p-6 text-primary-foreground md:p-8">
        <div className="flex flex-col gap-2">
          <span className="text-xs font-semibold tracking-wide text-brand uppercase">
            {consultingOverviewNote.eyebrow}
          </span>
          <h3 className="text-xl font-semibold text-balance">
            {consultingOverviewNote.title}
          </h3>
          <p className="max-w-2xl text-sm leading-relaxed text-primary-foreground/80">
            {consultingOverviewNote.description}
          </p>
        </div>

        <ul className="grid gap-4 md:grid-cols-3">
          {consultingOverviewNote.pillars.map((pillar, index) => (
            <li
              key={pillar.label}
              className="flex flex-col gap-2 border-t border-primary-foreground/20 pt-4"
            >
              <span
                className={
                  index === 1
                    ? 'font-semibold text-brand'
                    : 'font-semibold text-primary-foreground'
                }
              >
                {pillar.label}
              </span>
              <p className="text-sm leading-relaxed text-primary-foreground/75">
                {pillar.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
