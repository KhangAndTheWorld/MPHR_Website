'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, ChevronDown, Mail, Menu, Phone, X } from 'lucide-react'
import { uiText, useSiteData } from '@/lib/i18n'
import { useLanguage } from '@/lib/language-context'
import type { MenuLink } from '@/lib/site-data'
import { cn } from '@/lib/utils'
import { Logo } from './logo'

function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { lang, setLang } = useLanguage()
  const t = uiText[lang].header

  return (
    <div
      className={cn(
        'flex items-center',
        compact
          ? 'rounded-lg border border-border bg-background px-2.5 py-1.5 text-xs'
          : 'gap-2',
      )}
      role="group"
      aria-label={t.langLabel}
    >
      <button
        type="button"
        onClick={() => setLang('vi')}
        aria-pressed={lang === 'vi'}
        className={cn(
          'cursor-pointer transition-opacity',
          compact ? 'px-1' : '',
          lang === 'vi'
            ? compact
              ? 'font-bold text-brand'
              : 'font-semibold opacity-100'
            : compact
              ? 'font-medium text-muted-foreground hover:text-foreground'
              : 'opacity-70 hover:opacity-100',
        )}
        lang="vi"
      >
        VI
      </button>
      <span
        className={cn('opacity-40', compact ? 'px-0.5 text-muted-foreground' : '')}
        aria-hidden="true"
      >
        /
      </span>
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className={cn(
          'cursor-pointer transition-opacity',
          compact ? 'px-1' : '',
          lang === 'en'
            ? compact
              ? 'font-bold text-brand'
              : 'font-semibold opacity-100'
            : compact
              ? 'font-medium text-muted-foreground hover:text-foreground'
              : 'opacity-70 hover:opacity-100',
        )}
        lang="en"
      >
        EN
      </button>
    </div>
  )
}

function TopBar() {
  const { contact, socials } = useSiteData()

  return (
    <div className="hidden bg-primary text-primary-foreground md:block">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-xs">
        <div className="flex items-center gap-6">
          <a
            href={contact.hotlineHref}
            className="flex items-center gap-2 opacity-90 hover:opacity-100"
          >
            <Phone className="size-3.5" aria-hidden="true" />
            Hotline: {contact.hotline}
          </a>
          <a
            href={`mailto:${contact.email}`}
            className="flex items-center gap-2 opacity-90 hover:opacity-100"
          >
            <Mail className="size-3.5" aria-hidden="true" />
            {contact.email}
          </a>
        </div>
        <div className="flex items-center gap-5">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="opacity-80 hover:opacity-100"
            >
              {s.label}
            </a>
          ))}
          <span className="h-3 w-px bg-primary-foreground/30" aria-hidden="true" />
          <LanguageSwitcher />
        </div>
      </div>
    </div>
  )
}

function MenuItem({ item }: { item: MenuLink }) {
  const Icon = item.icon
  return (
    <li>
      <Link
        href={item.href}
        className="group/item flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-secondary focus-visible:bg-secondary"
      >
        <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand transition-colors group-hover/item:bg-brand group-hover/item:text-brand-foreground">
          <Icon className="size-5" aria-hidden="true" />
        </span>
        <span className="flex flex-col gap-0.5">
          <span className="text-sm font-semibold text-popover-foreground">
            {item.label}
          </span>
          <span className="text-xs leading-relaxed text-muted-foreground">
            {item.summary}
          </span>
        </span>
      </Link>
    </li>
  )
}

function AboutPanel() {
  const { aboutMenu } = useSiteData()
  return (
    <div className="w-96 rounded-2xl border border-border bg-popover p-2 shadow-xl">
      <ul className="flex flex-col">
        {aboutMenu.map((item) => (
          <MenuItem key={item.href + item.label} item={item} />
        ))}
      </ul>
    </div>
  )
}

function ServicesPanel() {
  const { contact, serviceMenu } = useSiteData()
  const { lang } = useLanguage()
  const t = uiText[lang].header

  return (
    <div className="w-[42rem] overflow-hidden rounded-2xl border border-border bg-popover shadow-xl">
      <ul className="grid grid-cols-2 gap-1 p-2">
        {serviceMenu.map((item) => (
          <MenuItem key={item.href + item.label} item={item} />
        ))}
      </ul>
      <div className="flex items-center justify-between border-t border-border bg-secondary px-5 py-3.5">
        <p className="text-xs text-muted-foreground">
          {t.unsureService}{' '}
          <a
            href={contact.hotlineHref}
            className="font-semibold text-primary hover:text-brand"
          >
            {t.callPrefix} {contact.hotline}
          </a>
        </p>
        <Link
          href="/#dich-vu"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-brand"
        >
          {t.allServices}
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  )
}

function MobileSubmenu({ items }: { items: MenuLink[] }) {
  return (
    <ul className="flex flex-col gap-1 pb-3 pl-3">
      {items.map((child) => (
        <li key={child.href + child.label}>
          <Link
            href={child.href}
            className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-secondary hover:text-foreground"
          >
            {child.label}
          </Link>
        </li>
      ))}
    </ul>
  )
}

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [expanded, setExpanded] = useState<string | null>(null)
  const { aboutMenu, contact, navItems, serviceMenu } = useSiteData()
  const { lang } = useLanguage()
  const t = uiText[lang].header

  return (
    <header className="sticky top-0 z-50">
      <TopBar />
      <div className="border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:h-20">
          <Logo priority />

          <nav aria-label={t.mainNavLabel} className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navItems.map((item) => (
                <li key={item.label} className="group relative">
                  <Link
                    href={item.href}
                    className="flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-foreground transition-colors hover:text-brand group-focus-within:text-brand"
                    aria-haspopup={item.menu ? 'true' : undefined}
                  >
                    {item.label}
                    {item.menu && (
                      <ChevronDown
                        className="size-4 text-muted-foreground transition-transform group-hover:rotate-180 group-focus-within:rotate-180"
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                  {item.menu && (
                    <div
                      className={cn(
                        'invisible absolute top-full pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100',
                        item.menu === 'services'
                          ? 'left-1/2 -translate-x-1/2'
                          : 'left-0',
                      )}
                    >
                      {item.menu === 'about' ? <AboutPanel /> : <ServicesPanel />}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <div className="md:hidden">
              <LanguageSwitcher compact />
            </div>
            <Link
              href="#lien-he"
              className="hidden rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-brand-foreground transition-opacity hover:opacity-90 sm:inline-flex"
            >
              {t.contactCta}
            </Link>
            <button
              type="button"
              className="flex size-10 items-center justify-center rounded-lg border border-border text-foreground lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t.closeMenu : t.openMenu}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {open && (
          <nav
            id="mobile-menu"
            aria-label={t.mobileNavLabel}
            className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-background lg:hidden"
          >
            <ul
              className="mx-auto flex max-w-7xl flex-col px-6 py-4"
              onClick={(e) => {
                if ((e.target as HTMLElement).closest('a')) setOpen(false)
              }}
            >
              {navItems.map((item) => {
                const submenu =
                  item.menu === 'about'
                    ? aboutMenu
                    : item.menu === 'services'
                      ? serviceMenu
                      : null
                const isExpanded = expanded === item.label
                return (
                  <li key={item.label} className="border-b border-border">
                    {submenu ? (
                      <>
                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          onClick={() =>
                            setExpanded(isExpanded ? null : item.label)
                          }
                          className="flex w-full items-center justify-between py-3 text-base font-medium text-foreground"
                        >
                          {item.label}
                          <ChevronDown
                            className={cn(
                              'size-4 text-muted-foreground transition-transform',
                              isExpanded && 'rotate-180',
                            )}
                            aria-hidden="true"
                          />
                        </button>
                        {isExpanded && <MobileSubmenu items={submenu} />}
                      </>
                    ) : (
                      <Link
                        href={item.href}
                        className="block py-3 text-base font-medium text-foreground"
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                )
              })}
              <li className="border-b border-border">
                <Link
                  href="#lien-he"
                  className="block py-3 text-base font-medium text-foreground"
                >
                  {t.mobileContact}
                </Link>
              </li>
              <li className="pt-4">
                <a
                  href={contact.hotlineHref}
                  className="flex items-center justify-center gap-2 rounded-lg bg-brand py-3 text-sm font-semibold text-brand-foreground"
                >
                  <Phone className="size-4" aria-hidden="true" />
                  {t.callPrefix} {contact.hotline}
                </a>
              </li>
            </ul>
          </nav>
        )}
      </div>
    </header>
  )
}
