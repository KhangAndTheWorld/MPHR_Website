'use client'

import { AlertCircle } from 'lucide-react'
import { uiText, useSiteData } from '@/lib/i18n'
import { useLanguage } from '@/lib/language-context'
import { ContentHeading } from './content-heading'

export function RecruitmentChallenges() {
  const { recruitmentChallenges, recruitmentOverviewNote } = useSiteData()
  const { lang } = useLanguage()
  const t = uiText[lang].recruitmentSections

  return (
    <section
      id="thach-thuc"
      aria-labelledby="challenges-title"
      className="flex flex-col gap-8"
    >
      <ContentHeading
        id="challenges-title"
        eyebrow={t.challengesEyebrow}
        title={t.challengesTitle}
        description={t.challengesDescription}
      />

      <ul className="grid gap-3 sm:grid-cols-2">
        {recruitmentChallenges.map((item, index) => {
          const isLastOdd =
            recruitmentChallenges.length % 2 === 1 &&
            index === recruitmentChallenges.length - 1
          return (
            <li
              key={item}
              className={`flex items-start gap-3.5 rounded-2xl border border-border bg-card p-5 ${
                isLastOdd ? 'sm:col-span-2' : ''
              }`}
            >
              <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                <AlertCircle className="size-3.5" aria-hidden="true" />
              </span>
              <span className="text-sm leading-relaxed text-card-foreground">
                <span className="sr-only">
                  {lang === 'en' ? `Challenge ${index + 1}: ` : `Khó khăn ${index + 1}: `}
                </span>
                {item}
              </span>
            </li>
          )
        })}
      </ul>

      <div className="flex flex-col gap-6 rounded-2xl bg-primary p-6 text-primary-foreground md:p-8">
        <div className="flex flex-col gap-2">
          <span className="text-xs font-semibold tracking-wide text-brand uppercase">
            {recruitmentOverviewNote.eyebrow}
          </span>
          <h3 className="text-xl font-semibold text-balance">
            {recruitmentOverviewNote.title}
          </h3>
          <p className="max-w-2xl text-sm leading-relaxed text-primary-foreground/80">
            {recruitmentOverviewNote.description}
          </p>
        </div>

        <ul className="grid gap-4 md:grid-cols-3">
          {recruitmentOverviewNote.metrics.map((metric, index) => (
            <li
              key={metric.label}
              className="flex flex-col gap-1.5 border-t border-primary-foreground/20 pt-4"
            >
              <span
                className={
                  index === 1
                    ? 'text-xl font-bold text-brand'
                    : 'text-xl font-bold text-primary-foreground'
                }
              >
                {metric.value}
              </span>
              <span className="text-sm leading-relaxed text-primary-foreground/75">
                {metric.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
