'use client'

import { ArrowRight, FileCheck2, Phone } from 'lucide-react'
import { useLanguage } from '@/lib/language-context'
import { contact } from '@/lib/site-data'
import { ContentHeading } from './content-heading'

export type ServiceCommitmentProps = {
  eyebrow: string
  title: string
  description: string
  resourceTitle: string
  resourceDescription: string
  resourceCta: string
  en?: {
    eyebrow: string
    title: string
    description: string
    resourceTitle: string
    resourceDescription: string
    resourceCta: string
  }
}

export function ServiceCommitment({
  eyebrow,
  title,
  description,
  resourceTitle,
  resourceDescription,
  resourceCta,
  en,
}: ServiceCommitmentProps) {
  const { lang } = useLanguage()
  const copy =
    lang === 'en' && en
      ? en
      : {
          eyebrow,
          title,
          description,
          resourceTitle,
          resourceDescription,
          resourceCta,
        }

  return (
    <section
      id="cam-ket"
      aria-labelledby="commitment-title"
      className="flex flex-col gap-8"
    >
      <ContentHeading
        id="commitment-title"
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={copy.description}
      />

      <div className="flex flex-col gap-6 rounded-2xl border border-border bg-card p-6 md:flex-row md:items-center md:justify-between md:p-8">
        <div className="flex items-start gap-4">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
            <FileCheck2 className="size-6" aria-hidden="true" />
          </span>
          <div className="flex flex-col gap-1.5">
            <h3 className="text-lg font-semibold text-card-foreground">
              {copy.resourceTitle}
            </h3>
            <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
              {copy.resourceDescription}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 flex-col gap-2 sm:flex-row md:flex-col">
          <a
            href="#lien-he"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            {copy.resourceCta}
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
          <a
            href={contact.hotlineHref}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-border px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-brand hover:text-brand"
          >
            <Phone className="size-4" aria-hidden="true" />
            Hotline 24/7: {contact.hotline}
          </a>
        </div>
      </div>
    </section>
  )
}
