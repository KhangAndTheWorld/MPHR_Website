'use client'

import Image from 'next/image'
import { uiText, useSiteData } from '@/lib/i18n'
import { useLanguage } from '@/lib/language-context'
import type { PartnerLogo } from '@/lib/site-data'
import { cn } from '@/lib/utils'

function LogoMarqueeRow({
  logos,
  direction,
}: {
  logos: PartnerLogo[]
  direction: 'rtl' | 'ltr'
}) {
  return (
    <div className="overflow-x-hidden py-4 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div
        className={cn(
          'flex w-max will-change-transform',
          direction === 'rtl' ? 'animate-marquee-rtl' : 'animate-marquee-ltr',
        )}
      >
        {[0, 1].map((copyIndex) => (
          <ul
            key={copyIndex}
            aria-hidden={copyIndex === 1 ? true : undefined}
            className="flex shrink-0 items-center gap-10 pr-10 md:gap-14 md:pr-14"
          >
            {logos.map((logo) => (
              <li
                key={`${copyIndex}-${logo.name}`}
                className="relative z-0 flex h-21 w-48 shrink-0 items-center justify-center transition-transform duration-200 ease-out hover:z-10 hover:scale-110 sm:h-24 sm:w-54"
              >
                <Image
                  src={logo.src}
                  alt={copyIndex === 0 ? logo.name : ''}
                  width={216}
                  height={84}
                  className="max-h-15 w-auto max-w-[180px] object-contain opacity-85 transition-opacity duration-200 hover:opacity-100 sm:max-h-[66px] sm:max-w-[204px]"
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}

export function Clients() {
  const { partnerLogosBottom, partnerLogosTop } = useSiteData()
  const { lang } = useLanguage()
  const t = uiText[lang].clients

  return (
    <section
      id="khach-hang"
      aria-labelledby="clients-title"
      className="border-b border-border bg-background"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 pt-20 pb-14 md:pt-24">
        <h2
          id="clients-title"
          className="text-center text-sm font-medium text-muted-foreground"
        >
          {t.title}
        </h2>

        <div className="flex flex-col gap-2">
          <LogoMarqueeRow logos={partnerLogosTop} direction="rtl" />
          <LogoMarqueeRow logos={partnerLogosBottom} direction="ltr" />
        </div>
      </div>
    </section>
  )
}
