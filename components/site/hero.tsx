'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { uiText } from '@/lib/i18n'
import { useLanguage } from '@/lib/language-context'
import { cn } from '@/lib/utils'

const SLIDE_DURATION_MS = 9500
const EXIT_DURATION_MS = 500
const TYPEWRITER_DURATION_MS = 1200

const TITLE_SIZE_STEPS = [
  'text-[36px] leading-[1.15] sm:text-[42px] lg:text-[48px] lg:leading-[1.12]',
  'text-[32px] leading-[1.15] sm:text-[38px] lg:text-[44px] lg:leading-[1.12]',
  'text-[28px] leading-[1.15] sm:text-[34px] lg:text-[38px] lg:leading-[1.15]',
  'text-[24px] leading-[1.18] sm:text-[30px] lg:text-[34px] lg:leading-[1.18]',
  'text-[22px] leading-[1.2] sm:text-[28px] lg:text-[32px] lg:leading-[1.18]',
  'text-[20px] leading-[1.2] sm:text-[26px] lg:text-[30px] lg:leading-[1.2]',
] as const

const TITLE_OVERFLOW_SAFETY_PX = 2

export function Hero() {
  const { lang } = useLanguage()
  const t = uiText[lang].hero
  const slides = t.slides

  const [slideIndex, setSlideIndex] = useState(0)
  const [isExiting, setIsExiting] = useState(false)
  const [typedLength, setTypedLength] = useState(0)
  const [fitStep, setFitStep] = useState(0)

  const titleBoxRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)

  const currentSlide = slides[slideIndex % slides.length]
  const fullDescription = currentSlide.description

  // Reset auto-fit step when slide, language, or title content changes
  useLayoutEffect(() => {
    setFitStep(0)
  }, [slideIndex, lang, currentSlide.titleStart, currentSlide.titleHighlight])

  // Shrink title font-size step-by-step if it overflows the fixed-height frame
  useLayoutEffect(() => {
    const box = titleBoxRef.current
    const heading = titleRef.current
    if (!box || !heading) return

    if (
      heading.scrollHeight + TITLE_OVERFLOW_SAFETY_PX > box.clientHeight &&
      fitStep < TITLE_SIZE_STEPS.length - 1
    ) {
      setFitStep((prev) => prev + 1)
    }
  }, [
    fitStep,
    slideIndex,
    lang,
    currentSlide.titleStart,
    currentSlide.titleHighlight,
  ])

  // Re-evaluate auto-fit when container width changes across breakpoints
  useEffect(() => {
    const box = titleBoxRef.current
    if (!box || typeof ResizeObserver === 'undefined') return

    let prevWidth = box.clientWidth
    const observer = new ResizeObserver((entries) => {
      const nextWidth = entries[0]?.contentRect.width ?? box.clientWidth
      if (Math.abs(nextWidth - prevWidth) > 1) {
        prevWidth = nextWidth
        setFitStep(0)
      }
    })

    observer.observe(box)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    setIsExiting(false)

    if (prefersReducedMotion) {
      setTypedLength(fullDescription.length)
      const nextTimer = window.setTimeout(() => {
        setSlideIndex((prev) => (prev + 1) % slides.length)
      }, SLIDE_DURATION_MS)
      return () => window.clearTimeout(nextTimer)
    }

    setTypedLength(0)

    let rafId = 0
    const startTime = performance.now()

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / TYPEWRITER_DURATION_MS)
      const nextLength = Math.floor(progress * fullDescription.length)
      setTypedLength(nextLength)

      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick)
      }
    }

    rafId = window.requestAnimationFrame(tick)

    const exitTimer = window.setTimeout(() => {
      setIsExiting(true)
    }, SLIDE_DURATION_MS - EXIT_DURATION_MS)

    const nextTimer = window.setTimeout(() => {
      setIsExiting(false)
      setSlideIndex((prev) => (prev + 1) % slides.length)
    }, SLIDE_DURATION_MS)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.clearTimeout(exitTimer)
      window.clearTimeout(nextTimer)
    }
  }, [slideIndex, lang, fullDescription.length, slides.length])

  const displayedDescription = fullDescription.slice(0, typedLength)
  const isTyping = typedLength < fullDescription.length

  return (
    <section
      id="gioi-thieu"
      className="relative overflow-hidden bg-secondary"
      aria-labelledby="hero-title"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 md:py-24 lg:grid-cols-12 lg:gap-16 lg:pt-12 lg:pb-16 xl:pt-14 xl:pb-20">
        <div className="flex flex-col gap-8 lg:col-span-6 lg:gap-5 xl:gap-6">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground">
            <span className="size-1.5 rounded-full bg-brand" aria-hidden="true" />
            {t.badge}
          </span>

          <div
            key={`${lang}-${slideIndex}`}
            className={cn(
              'flex flex-col gap-5 lg:gap-3.5 will-change-transform',
              isExiting ? 'animate-hero-slide-out' : 'animate-hero-slide-in',
            )}
          >
            <div
              ref={titleBoxRef}
              className="h-[156px] overflow-hidden sm:h-[144px] lg:h-[160px]"
            >
              <h1
                ref={titleRef}
                id="hero-title"
                className={cn(
                  'font-bold tracking-tight text-balance text-primary',
                  TITLE_SIZE_STEPS[fitStep],
                )}
              >
                {currentSlide.titleStart}
                <span className="block text-brand">
                  {currentSlide.titleHighlight}
                </span>
              </h1>
            </div>

            <div className="h-[144px] overflow-hidden sm:h-[112px] lg:h-[120px]">
              <p
                className="grid max-w-xl text-[15px] leading-relaxed text-pretty text-muted-foreground sm:text-base md:text-lg"
                aria-label={fullDescription}
              >
                <span
                  className="invisible col-start-1 row-start-1 select-none"
                  aria-hidden="true"
                >
                  {fullDescription}
                </span>
                <span
                  className="col-start-1 row-start-1"
                  aria-hidden="true"
                >
                  {displayedDescription}
                  {isTyping && (
                    <span className="ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[0.12em] animate-pulse bg-brand" />
                  )}
                </span>
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="#lien-he"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              {t.primaryCta}
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href="#dich-vu"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-background px-6 py-3.5 text-sm font-semibold text-foreground transition-colors hover:border-primary"
            >
              {t.secondaryCta}
            </a>
          </div>

          <ul className="flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:flex-wrap sm:gap-x-6 lg:gap-y-2 lg:pt-4">
            {t.highlights.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 text-sm text-foreground"
              >
                <span className="flex size-5 items-center justify-center rounded-full bg-brand-soft text-brand">
                  <Check className="size-3" aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative lg:col-span-6">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border shadow-xl">
            <Image
              src="/images/hero.png"
              alt={t.imageAlt}
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>

          <a
            href="#dich-vu"
            className="group absolute -bottom-6 left-4 flex max-w-xs items-center gap-4 rounded-xl border border-border bg-background p-4 shadow-lg transition-transform hover:-translate-y-0.5 md:-left-8"
          >
            <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary text-xs font-bold text-primary-foreground">
              360
            </span>
            <span className="flex flex-col">
              <span className="text-xs font-medium text-brand">
                {t.cardTag}
              </span>
              <span className="text-sm font-semibold text-foreground">
                {t.cardTitle}
              </span>
            </span>
            <ArrowUpRight
              className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-brand"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  )
}
