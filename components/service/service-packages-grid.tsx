import { Check, Plus } from 'lucide-react'
import type { StaffingPackage } from '@/lib/site-data'
import { ContentHeading } from './content-heading'

export type ServicePackagesGridProps = {
  id: string
  titleId: string
  eyebrow: string
  title: string
  description: string
  packages: StaffingPackage[]
  customTitle: string
  customDescription: string
  customCtaLabel?: string
}

export function ServicePackagesGrid({
  id,
  titleId,
  eyebrow,
  title,
  description,
  packages,
  customTitle,
  customDescription,
  customCtaLabel = 'Trao đổi nhu cầu',
}: ServicePackagesGridProps) {
  return (
    <section id={id} aria-labelledby={titleId} className="flex flex-col gap-8">
      <ContentHeading
        id={titleId}
        eyebrow={eyebrow}
        title={title}
        description={description}
      />

      <ul className="grid gap-4 sm:grid-cols-2">
        {packages.map((pkg) => {
          const Icon = pkg.icon
          return (
            <li
              key={pkg.title}
              className="flex flex-col gap-5 rounded-2xl border border-border bg-card p-6 transition-colors hover:border-brand"
            >
              <span className="flex size-11 items-center justify-center rounded-xl bg-brand-soft text-brand">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-1.5">
                <h3 className="text-lg font-semibold text-card-foreground">
                  {pkg.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {pkg.description}
                </p>
              </div>
              <ul className="mt-auto flex flex-col gap-2 border-t border-border pt-4">
                {pkg.scope.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm text-card-foreground"
                  >
                    <Check
                      className="size-4 shrink-0 text-brand"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          )
        })}
      </ul>

      <div className="flex flex-col gap-4 rounded-2xl border border-dashed border-brand/50 bg-brand-soft p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand text-brand-foreground">
            <Plus className="size-5" aria-hidden="true" />
          </span>
          <div className="flex flex-col gap-1">
            <h3 className="font-semibold text-primary">{customTitle}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {customDescription}
            </p>
          </div>
        </div>
        <a
          href="#lien-he"
          className="shrink-0 rounded-lg bg-primary px-5 py-3 text-center text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
        >
          {customCtaLabel}
        </a>
      </div>
    </section>
  )
}
