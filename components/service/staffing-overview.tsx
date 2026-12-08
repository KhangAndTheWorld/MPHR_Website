'use client'

import { Check } from 'lucide-react'
import { uiText, useSiteData } from '@/lib/i18n'
import { useLanguage } from '@/lib/language-context'
import { ContentHeading } from './content-heading'

export function StaffingOverview() {
  const { staffingModel, staffingReasons } = useSiteData()
  const { lang } = useLanguage()
  const t = uiText[lang].staffingSections

  return (
    <section
      id="ly-do-su-dung"
      aria-labelledby="reasons-title"
      className="flex flex-col gap-8"
    >
      <ContentHeading
        id="reasons-title"
        eyebrow={t.overviewEyebrow}
        title={t.overviewTitle}
        description={t.overviewDescription}
      />

      <ul className="grid gap-3 sm:grid-cols-2">
        {staffingReasons.map((reason, index) => {
          const isLastOdd =
            staffingReasons.length % 2 === 1 &&
            index === staffingReasons.length - 1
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
            {staffingModel.eyebrow}
          </span>
          <h3 className="text-xl font-semibold text-balance">
            {staffingModel.title}
          </h3>
          <p className="max-w-2xl text-sm leading-relaxed text-primary-foreground/80">
            {staffingModel.description}
          </p>
        </div>

        <ul className="grid gap-4 md:grid-cols-3">
          {staffingModel.parties.map((party, index) => (
            <li
              key={party.role}
              className="flex flex-col gap-2 border-t border-primary-foreground/20 pt-4"
            >
              <span
                className={
                  index === 1
                    ? 'text-xs font-semibold text-brand'
                    : 'text-xs font-semibold text-primary-foreground/70'
                }
              >
                {party.role}
              </span>
              <span className="font-semibold">{party.title}</span>
              <p className="text-sm leading-relaxed text-primary-foreground/75">
                {party.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
