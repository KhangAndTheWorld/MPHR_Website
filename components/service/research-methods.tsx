'use client'

import { uiText, useSiteData } from '@/lib/i18n'
import { useLanguage } from '@/lib/language-context'
import { cn } from '@/lib/utils'
import { ContentHeading } from './content-heading'

export function ResearchMethods() {
  const { researchMethods } = useSiteData()
  const { lang } = useLanguage()
  const t = uiText[lang].researchSections

  return (
    <section
      id="phuong-thuc"
      aria-labelledby="research-methods-title"
      className="flex flex-col gap-8"
    >
      <ContentHeading
        id="research-methods-title"
        eyebrow={t.methodsEyebrow}
        title={t.methodsTitle}
        description={t.methodsDescription}
      />

      <div className="rounded-2xl bg-primary p-6 text-primary-foreground md:p-8">
        <ul className="grid gap-6 md:grid-cols-2">
          {researchMethods.map((method, index) => {
            const Icon = method.icon
            const isLastOdd =
              researchMethods.length % 2 === 1 &&
              index === researchMethods.length - 1
            return (
              <li
                key={method.code}
                className={cn(
                  'flex flex-col gap-3 rounded-xl border border-primary-foreground/15 bg-primary-foreground/5 p-5',
                  isLastOdd && 'md:col-span-2',
                )}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="flex size-10 items-center justify-center rounded-lg bg-brand text-brand-foreground">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-semibold tracking-wider text-primary-foreground/60">
                    {method.code}
                  </span>
                </div>
                <h3 className="text-base font-semibold">{method.title}</h3>
                <p className="text-sm leading-relaxed text-primary-foreground/75">
                  {method.description}
                </p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
