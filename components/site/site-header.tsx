'use client'

import { useState } from 'react'
import { ChevronDown, Mail, Menu, Phone, X } from 'lucide-react'
import { contact, navItems, socials } from '@/lib/site-data'
import { Logo } from './logo'

function TopBar() {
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
          <div className="flex items-center gap-2" aria-label="Ngôn ngữ">
            <span className="font-semibold" aria-current="true">
              VI
            </span>
            <span className="opacity-40" aria-hidden="true">
              /
            </span>
            <a href="#" className="opacity-70 hover:opacity-100" lang="en">
              EN
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50">
      <TopBar />
      <div className="border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:h-20">
          <Logo />

          <nav aria-label="Điều hướng chính" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navItems.map((item) => (
                <li key={item.label} className="group relative">
                  <a
                    href={item.href}
                    className="flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-foreground transition-colors hover:text-brand"
                    aria-haspopup={item.children ? 'true' : undefined}
                  >
                    {item.label}
                    {item.children && (
                      <ChevronDown
                        className="size-4 text-muted-foreground transition-transform group-hover:rotate-180 group-focus-within:rotate-180"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                  {item.children && (
                    <div className="invisible absolute top-full left-0 pt-2 opacity-0 transition-all group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                      <ul className="flex w-72 flex-col rounded-xl border border-border bg-popover p-2 shadow-lg">
                        {item.children.map((child) => (
                          <li key={child.label}>
                            <a
                              href={child.href}
                              className="block rounded-md px-3 py-2 text-sm text-popover-foreground transition-colors hover:bg-brand-soft hover:text-brand"
                            >
                              {child.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#lien-he"
              className="hidden rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-brand-foreground transition-opacity hover:opacity-90 sm:inline-flex"
            >
              Liên hệ tư vấn
            </a>
            <button
              type="button"
              className="flex size-10 items-center justify-center rounded-lg border border-border text-foreground lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Đóng menu' : 'Mở menu'}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {open && (
          <nav
            id="mobile-menu"
            aria-label="Điều hướng di động"
            className="border-t border-border bg-background lg:hidden"
          >
            <ul className="mx-auto flex max-w-7xl flex-col px-6 py-4">
              {[...navItems, { label: 'Liên hệ', href: '#lien-he' }].map(
                (item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="block border-b border-border py-3 text-base font-medium text-foreground"
                    >
                      {item.label}
                    </a>
                  </li>
                ),
              )}
              <li className="pt-4">
                <a
                  href={contact.hotlineHref}
                  className="flex items-center justify-center gap-2 rounded-lg bg-brand py-3 text-sm font-semibold text-brand-foreground"
                >
                  <Phone className="size-4" aria-hidden="true" />
                  Gọi {contact.hotline}
                </a>
              </li>
            </ul>
          </nav>
        )}
      </div>
    </header>
  )
}
