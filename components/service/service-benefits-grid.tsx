import type { StaffingAdvantage } from '@/lib/site-data'
import { cn } from '@/lib/utils'
import { ContentHeading } from './content-heading'

export type ServiceBenefitsGridProps = {
  id: string
  titleId: string
  eyebrow: string
  title: string
  description: string
  items: StaffingAdvantage[]
  columns?: 2 | 3
}

export function ServiceBenefitsGrid({
  id,
  titleId,
  eyebrow,
  title,
  description,
  items,
  columns = 3,
}: ServiceBenefitsGridProps) {
  return (
    <section id={id} aria-labelledby={titleId} className="flex flex-col gap-8">
      <ContentHeading
        id={titleId}
        eyebrow={eyebrow}
        title={title}
        description={description}
      />

      <ul
        className={cn(
          'grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2',
          columns === 3 && 'xl:grid-cols-3',
        )}
      >
        {items.map((item) => {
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
