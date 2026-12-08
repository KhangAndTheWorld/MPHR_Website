'use client'

import { useSiteData } from '@/lib/i18n'
import { useLanguage } from '@/lib/language-context'
import type { StaffingAdvantage } from '@/lib/site-data'
import { cn } from '@/lib/utils'
import { ContentHeading } from './content-heading'

export type ServiceBenefitsGridProps = {
  id: string
  titleId: string
  eyebrow: string
  title: string
  description: string
  datasetKey?: 'research'
  items?: StaffingAdvantage[]
  columns?: 2 | 3
  en?: {
    eyebrow: string
    title: string
    description: string
    items?: StaffingAdvantage[]
  }
}

export function ServiceBenefitsGrid({
  id,
  titleId,
  eyebrow,
  title,
  description,
  datasetKey,
  items,
  columns = 3,
  en,
}: ServiceBenefitsGridProps) {
  const { lang } = useLanguage()
  const { researchBenefits } = useSiteData()
  const resolvedItems =
    datasetKey === 'research'
      ? researchBenefits
      : (lang === 'en' && en?.items ? en.items : items) ?? []

  const copy =
    lang === 'en' && en
      ? { ...en, items: resolvedItems }
      : { eyebrow, title, description, items: resolvedItems }

  return (
    <section id={id} aria-labelledby={titleId} className="flex flex-col gap-8">
      <ContentHeading
        id={titleId}
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={copy.description}
      />

      <ul
        className={cn(
          'grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2',
          columns === 3 && 'xl:grid-cols-3',
        )}
      >
        {copy.items.map((item) => {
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
