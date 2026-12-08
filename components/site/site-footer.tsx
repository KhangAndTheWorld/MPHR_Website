'use client'

import Link from 'next/link'
import { Mail, MapPin, Phone } from 'lucide-react'
import { uiText, useSiteData } from '@/lib/i18n'
import { useLanguage } from '@/lib/language-context'
import { Logo } from './logo'

function FooterColumn({
  title,
  links,
}: {
  title: string
  links: { label: string; href: string }[]
}) {
  return (
    <div className="flex flex-col gap-5">
      <h3 className="text-sm font-semibold tracking-wide uppercase">{title}</h3>
      <ul className="flex flex-col gap-3">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function SiteFooter() {
  const { contact, services, socials } = useSiteData()
  const { lang } = useLanguage()
  const t = uiText[lang].footer

  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-2 lg:grid-cols-12">
        <div className="flex flex-col gap-6 lg:col-span-5">
          <Logo inverted />
          <p className="text-sm font-semibold">{t.companyName}</p>
          <ul className="flex flex-col gap-4 text-sm text-primary-foreground/70">
            {contact.offices.map((office) => (
              <li key={office.label} className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                <span>
                  <span className="font-medium text-primary-foreground">
                    {office.label}:
                  </span>{' '}
                  {office.address}
                </span>
              </li>
            ))}
            <li>
              <a
                href={contact.hotlineHref}
                className="flex gap-3 hover:text-primary-foreground"
              >
                <Phone className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                Hotline: {contact.hotline}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${contact.email}`}
                className="flex gap-3 hover:text-primary-foreground"
              >
                <Mail className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                {contact.email}
              </a>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <FooterColumn
            title={t.servicesTitle}
            links={services.map((s) => ({ label: s.title, href: s.href }))}
          />
        </div>

        <div className="lg:col-span-2">
          <FooterColumn title={t.aboutTitle} links={t.aboutLinks} />
        </div>

        <div className="flex flex-col gap-5 lg:col-span-2">
          <h3 className="text-sm font-semibold tracking-wide uppercase">
            {t.connectTitle}
          </h3>
          <ul className="flex flex-col gap-3">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="pt-2 text-sm text-primary-foreground/70">
            {t.memberOf}{' '}
            <span className="font-semibold text-primary-foreground">
              MP Group
            </span>
          </p>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-6 text-xs text-primary-foreground/60 md:flex-row md:justify-between">
          <p>
            {'© 2021 Công ty Cổ phần Nguồn lực MP (MPHR). All rights reserved.'}
          </p>
          <p>Designed by @KhangAndTheWorld</p>
        </div>
      </div>
    </footer>
  )
}
