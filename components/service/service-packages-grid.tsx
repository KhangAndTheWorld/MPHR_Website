'use client'

import { Check, Plus } from 'lucide-react'
import { useSiteData } from '@/lib/i18n'
import { useLanguage } from '@/lib/language-context'
import type { StaffingPackage } from '@/lib/site-data'
import { ContentHeading } from './content-heading'

export type ServicePackagesGridProps = {
  id: string
  titleId: string
  eyebrow: string
  title: string
  description: string
  datasetKey?: 'research'
  packages?: StaffingPackage[]
  customTitle: string
  customDescription: string
  customCtaLabel?: string
  en?: {
    eyebrow: string
    title: string
    description: string
    packages?: StaffingPackage[]
    customTitle: string
    customDescription: string
    customCtaLabel?: string
  }
}

export function ServicePackagesGrid({
  id,
  titleId,
  eyebrow,
  title,
  description,
  datasetKey,
  packages,
  customTitle,
  customDescription,
  customCtaLabel = 'Trao đổi nhu cầu',
  en,
}: ServicePackagesGridProps) {
  const { lang } = useLanguage()
  const { researchPackages } = useSiteData()
  const resolvedPackages =
    datasetKey === 'research'
      ? researchPackages
      : (lang === 'en' && en?.packages ? en.packages : packages) ?? []

  const copy =
    lang === 'en' && en
      ? {
          ...en,
          packages: resolvedPackages,
          customCtaLabel: en.customCtaLabel ?? 'Discuss Your Needs',
        }
      : {
          eyebrow,
          title,
          description,
          packages: resolvedPackages,
          customTitle,
          customDescription,
          customCtaLabel,
        }

  return (
    <section id={id} aria-labelledby={titleId} className="flex flex-col gap-8">
      <ContentHeading
        id={titleId}
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={copy.description}
      />

      <ul className="grid gap-4 sm:grid-cols-2">
        {copy.packages.map((pkg) => {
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
            <h3 className="font-semibold text-primary">{copy.customTitle}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {copy.customDescription}
            </p>
          </div>
        </div>
        <a
          href="#lien-he"
          className="shrink-0 rounded-lg bg-primary px-5 py-3 text-center text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
        >
          {copy.customCtaLabel}
        </a>
      </div>
    </section>
  )
}
