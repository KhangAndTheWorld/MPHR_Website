'use client'

import { useLanguage } from '@/lib/language-context'
import type { RecruitmentStep } from '@/lib/site-data'
import { cn } from '@/lib/utils'
import { ContentHeading } from './content-heading'

export type ServiceTimelineProps = {
  id: string
  titleId: string
  eyebrow: string
  title: string
  description: string
  steps: RecruitmentStep[]
  en?: {
    eyebrow: string
    title: string
    description: string
    steps: RecruitmentStep[]
  }
}

export function ServiceTimeline({
  id,
  titleId,
  eyebrow,
  title,
  description,
  steps,
  en,
}: ServiceTimelineProps) {
  const { lang } = useLanguage()
  const copy =
    lang === 'en' && en
      ? en
      : { eyebrow, title, description, steps }

  return (
    <section id={id} aria-labelledby={titleId} className="flex flex-col gap-8">
      <ContentHeading
        id={titleId}
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={copy.description}
      />

      <ol className="flex flex-col">
        {copy.steps.map((step, index) => {
          const isLast = index === copy.steps.length - 1
          return (
            <li key={step.title} className="flex gap-5">
              <div className="flex flex-col items-center">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full border-2 border-brand bg-background text-sm font-bold text-brand">
                  {index + 1}
                </span>
                {!isLast && (
                  <span className="w-px flex-1 bg-border" aria-hidden="true" />
                )}
              </div>
              <div
                className={cn(
                  'flex flex-1 flex-col gap-1.5 pt-1.5',
                  !isLast && 'pb-7',
                )}
              >
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="font-semibold text-primary">
                    <span className="sr-only">
                      {lang === 'en' ? `Step ${index + 1}: ` : `Bước ${index + 1}: `}
                    </span>
                    {step.title}
                  </h3>
                  {step.badge && (
                    <span className="rounded-full bg-brand-soft px-2.5 py-0.5 text-xs font-semibold text-brand">
                      {step.badge}
                    </span>
                  )}
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
