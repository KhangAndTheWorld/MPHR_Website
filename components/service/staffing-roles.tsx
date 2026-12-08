'use client'

import { Check } from 'lucide-react'
import { uiText, useSiteData } from '@/lib/i18n'
import { useLanguage } from '@/lib/language-context'
import { ContentHeading } from './content-heading'

export function StaffingRoles() {
  const { staffingRoles } = useSiteData()
  const { lang } = useLanguage()
  const t = uiText[lang].staffingSections

  return (
    <section
      id="vi-tri-cung-ung"
      aria-labelledby="roles-title"
      className="flex flex-col gap-8"
    >
      <ContentHeading
        id="roles-title"
        eyebrow={t.rolesEyebrow}
        title={t.rolesTitle}
        description={t.rolesDescription}
      />

      <ul className="grid gap-4 sm:grid-cols-2">
        {staffingRoles.map((role) => {
          const Icon = role.icon
          return (
            <li
              key={role.title}
              className="flex flex-col gap-5 rounded-2xl bg-secondary p-6"
            >
              <div className="flex items-start gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="font-semibold text-primary">{role.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {role.summary}
                  </p>
                </div>
              </div>
              <ul className="flex flex-col gap-2 border-t border-border pt-4">
                {role.requirements.map((req) => (
                  <li
                    key={req}
                    className="flex items-start gap-2 text-sm text-foreground"
                  >
                    <Check
                      className="mt-0.5 size-4 shrink-0 text-brand"
                      aria-hidden="true"
                    />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
