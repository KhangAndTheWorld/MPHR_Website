'use client'

import { Phone } from 'lucide-react'
import { uiText, useSiteData } from '@/lib/i18n'
import { useLanguage } from '@/lib/language-context'

export function FloatingCall() {
  const { contact } = useSiteData()
  const { lang } = useLanguage()
  const t = uiText[lang].floatingCall

  return (
    <a
      href={contact.hotlineHref}
      aria-label={`${t.ariaLabelPrefix} ${contact.hotline}`}
      className="fixed right-5 bottom-5 z-40 flex items-center gap-2 rounded-full bg-brand py-3 pr-5 pl-3 text-sm font-semibold text-brand-foreground shadow-lg transition-transform hover:-translate-y-0.5"
    >
      <span className="flex size-8 items-center justify-center rounded-full bg-brand-foreground/20">
        <Phone className="size-4" aria-hidden="true" />
      </span>
      <span className="hidden sm:inline">{contact.hotline}</span>
      <span className="sm:hidden">{t.callNow}</span>
    </a>
  )
}
