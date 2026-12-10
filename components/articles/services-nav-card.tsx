'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { useSiteData } from '@/lib/i18n'
import { useLanguage } from '@/lib/language-context'

export function ServicesNavCard() {
  const { sidebarServices } = useSiteData()
  const { lang } = useLanguage()

  const heading = lang === 'en' ? 'MPHR Services' : 'Dịch vụ của MPHR'

  return (
    <nav
      aria-label={heading}
      className="overflow-hidden rounded-2xl border-2 border-primary bg-white shadow-xs"
    >
      {/* Card Header with MPHR Logo */}
      <div className="flex flex-col items-center gap-2 border-b border-primary/15 bg-white px-5 py-5 text-center">
        <Image
          src="/images/logo_mphr.png"
          alt="MPHR Logo"
          width={148}
          height={44}
          className="h-8 w-auto object-contain"
        />
        <h2 className="text-sm font-bold tracking-wide text-primary uppercase">
          {heading}
        </h2>
      </div>

      {/* Service Navigation List */}
      <ul className="flex flex-col">
        {sidebarServices.map((item) => (
          <li
            key={item.href + item.label}
            className="border-b border-border last:border-b-0"
          >
            <Link
              href={item.href}
              className="group flex items-center justify-between gap-3 bg-white px-5 py-3.5 text-sm font-medium text-primary transition-colors duration-200 hover:bg-primary hover:text-white focus-visible:bg-primary focus-visible:text-white focus-visible:outline-none"
            >
              <span>{item.label}</span>
              <ArrowRight
                className="size-4 shrink-0 text-primary transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-white group-focus-visible:text-white"
                aria-hidden="true"
              />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
