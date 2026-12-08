'use client'

import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { ArrowUp, Phone, X } from 'lucide-react'
import { uiText, useSiteData } from '@/lib/i18n'
import { useLanguage } from '@/lib/language-context'

const BACK_TO_TOP_THRESHOLD_PX = 300

function ZaloIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect width="24" height="24" rx="6" fill="#0068FF" />
      <path
        d="M17.2 7.4H12.5V8.9H15.1L12.3 13.6V14.8H17.3V13.3H14.5L17.2 8.6V7.4Z"
        fill="white"
      />
      <path
        d="M6.8 14.8H11.2V13.3H8.7L11.1 8.8V7.4H6.9V8.9H9.3L6.8 13.5V14.8Z"
        fill="white"
      />
    </svg>
  )
}

export function FloatingCall() {
  const { contact } = useSiteData()
  const { lang } = useLanguage()
  const pathname = usePathname()
  const t = uiText[lang].floatingCall

  const [open, setOpen] = useState(false)
  const [showBackToTop, setShowBackToTop] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const updateScrollState = () => {
      setShowBackToTop(window.scrollY > BACK_TO_TOP_THRESHOLD_PX)
    }

    updateScrollState()
    window.addEventListener('scroll', updateScrollState, { passive: true })
    return () => window.removeEventListener('scroll', updateScrollState)
  }, [pathname])

  useEffect(() => {
    if (!open) return

    const handlePointerDown = (event: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false)
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        triggerRef.current?.focus()
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div
      ref={containerRef}
      className="fixed right-5 bottom-5 z-50 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6"
    >
      {showBackToTop && (
        <button
          type="button"
          onClick={handleBackToTop}
          aria-label={t.backToTopAria}
          className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-border bg-background text-primary shadow-md transition-[background-color,border-color,box-shadow] duration-150 hover:border-primary/40 hover:bg-secondary hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary animate-in fade-in zoom-in-95"
        >
          <ArrowUp className="size-4" aria-hidden="true" />
        </button>
      )}

      {open && (
        <div
          id="floating-contact-menu"
          role="menu"
          className="flex min-w-[236px] flex-col gap-1 rounded-2xl border border-border bg-background p-2 shadow-xl animate-in fade-in slide-in-from-bottom-2 duration-150"
        >
          <a
            href={contact.hotlineHref}
            role="menuitem"
            aria-label={`${t.hotlineAria} ${contact.hotline}`}
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary focus-visible:bg-secondary focus-visible:outline-none"
          >
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">
              <Phone className="size-4" aria-hidden="true" />
            </span>
            <span className="whitespace-nowrap">
              {t.hotlinePrefix}{' '}
              <span className="font-semibold text-primary">
                {contact.hotline}
              </span>
            </span>
          </a>

          <a
            href={contact.zaloHref}
            target="_blank"
            rel="noopener noreferrer"
            role="menuitem"
            aria-label={t.zaloAria}
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary focus-visible:bg-secondary focus-visible:outline-none"
          >
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#0068FF]/10">
              <ZaloIcon className="size-5" />
            </span>
            <span className="whitespace-nowrap">{t.zaloLabel}</span>
          </a>
        </div>
      )}

      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-haspopup="menu"
        aria-controls="floating-contact-menu"
        aria-label={open ? t.closeAriaLabel : t.openAriaLabel}
        onClick={() => setOpen((prev) => !prev)}
        className="flex cursor-pointer items-center gap-2 rounded-full bg-brand py-2.5 pr-4 pl-2.5 text-sm font-semibold text-brand-foreground shadow-lg transition-[filter,box-shadow] duration-150 hover:brightness-95 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:py-3 sm:pr-5 sm:pl-3"
      >
        <span className="flex size-8 items-center justify-center rounded-full bg-brand-foreground/20">
          {open ? (
            <X className="size-4" aria-hidden="true" />
          ) : (
            <Phone className="size-4" aria-hidden="true" />
          )}
        </span>
        <span>{t.buttonLabel}</span>
      </button>
    </div>
  )
}
