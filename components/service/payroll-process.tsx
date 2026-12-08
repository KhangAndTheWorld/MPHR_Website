'use client'

import { uiText, usePayrollData } from '@/lib/i18n'
import { useLanguage } from '@/lib/language-context'
import { cn } from '@/lib/utils'
import { ContentHeading } from './content-heading'

const cycleDays = Array.from({ length: 10 }, (_, i) => i + 1)

function formatRange(start: number, end: number, prefix: string) {
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${prefix} ${pad(start)}–${pad(end)}`
}

function MonthlyCycle() {
  const { monthlyCycle } = usePayrollData()
  const { lang } = useLanguage()
  const t = uiText[lang].payrollSections

  const activeDay = (day: number) =>
    monthlyCycle.findIndex((m) => day >= m.start && day <= m.end)

  return (
    <div className="flex flex-col gap-6 rounded-2xl bg-primary p-6 text-primary-foreground md:p-8">
      <div className="flex flex-col gap-1">
        <span className="text-xs font-semibold tracking-wide text-brand uppercase">
          {t.cycleTitle}
        </span>
        <h3 className="text-xl font-semibold text-balance">
          {t.cycleSubtitle}
        </h3>
      </div>

      <ol
        className="grid grid-cols-10 gap-1"
        aria-label={t.cycleTitle}
      >
        {cycleDays.map((day) => {
          const phase = activeDay(day)
          return (
            <li
              key={day}
              className={cn(
                'flex h-12 flex-col items-center justify-center rounded-md text-xs font-semibold md:h-14 md:text-sm',
                phase === -1
                  ? 'bg-primary-foreground/10 text-primary-foreground/50'
                  : phase === monthlyCycle.length - 1
                    ? 'bg-brand text-brand-foreground'
                    : 'bg-primary-foreground text-primary',
              )}
            >
              <span className="sr-only">{t.dayPrefix} </span>
              {String(day).padStart(2, '0')}
            </li>
          )
        })}
      </ol>

      <ul className="grid gap-4 md:grid-cols-3">
        {monthlyCycle.map((milestone, index) => (
          <li
            key={milestone.title}
            className="flex flex-col gap-2 border-t border-primary-foreground/20 pt-4"
          >
            <span
              className={cn(
                'text-xs font-semibold',
                index === monthlyCycle.length - 1
                  ? 'text-brand'
                  : 'text-primary-foreground/70',
              )}
            >
              {formatRange(milestone.start, milestone.end, t.dayPrefix)}
            </span>
            <span className="font-semibold">{milestone.title}</span>
            <p className="text-sm leading-relaxed text-primary-foreground/75">
              {milestone.description}
            </p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function PayrollProcess() {
  const { payrollSteps } = usePayrollData()
  const { lang } = useLanguage()
  const t = uiText[lang].payrollSections

  return (
    <section
      id="quy-trinh"
      aria-labelledby="process-title"
      className="flex flex-col gap-8"
    >
      <ContentHeading
        id="process-title"
        eyebrow={t.processEyebrow}
        title={t.processTitle}
        description={t.processDescription}
      />

      <ol className="flex flex-col">
        {payrollSteps.map((step, index) => {
          const isLast = index === payrollSteps.length - 1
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
                className={cn('flex flex-1 flex-col gap-4 pt-2', !isLast && 'pb-8')}
              >
                <div className="flex flex-col gap-1">
                  <h3 className="font-semibold text-primary">
                    <span className="sr-only">
                      {lang === 'en' ? `Step ${index + 1}: ` : `Bước ${index + 1}: `}
                    </span>
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
                {index === 4 && <MonthlyCycle />}
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
