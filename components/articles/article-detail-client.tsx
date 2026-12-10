'use client'

import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  ChevronRight,
  Clock,
  User,
} from 'lucide-react'
import { ServicesNavCard } from '@/components/articles/services-nav-card'
import type { Article, ArticleBlock } from '@/lib/articles-data'
import { useLanguage } from '@/lib/language-context'

const copy = {
  vi: {
    home: 'Trang chủ',
    blog: 'Blog nhân sự',
    news: 'Tin tức',
    minRead: 'phút đọc',
    tocTitle: 'Mục lục bài viết',
    relatedTitle: 'Bài viết liên quan',
    viewAll: 'Xem tất cả',
    backToList: 'Quay lại danh sách',
    readMore: 'Xem thêm',
  },
  en: {
    home: 'Home',
    blog: 'HR Blog',
    news: 'News',
    minRead: 'min read',
    tocTitle: 'Table of Contents',
    relatedTitle: 'Related Articles',
    viewAll: 'View all',
    backToList: 'Back to list',
    readMore: 'Read more',
  },
} as const

function renderBlock(block: ArticleBlock, index: number) {
  switch (block.type) {
    case 'heading':
      if (block.level === 2) {
        return (
          <h2
            key={index}
            id={block.id}
            className="mt-8 scroll-mt-24 text-xl font-bold text-primary md:text-2xl"
          >
            {block.text}
          </h2>
        )
      }
      return (
        <h3
          key={index}
          id={block.id}
          className="mt-6 scroll-mt-24 text-lg font-semibold text-foreground"
        >
          {block.text}
        </h3>
      )

    case 'paragraph':
      return (
        <p key={index} className="mt-4 text-base leading-relaxed text-foreground/90">
          {block.text}
        </p>
      )

    case 'list':
      return (
        <ul key={index} className="mt-4 flex flex-col gap-2.5 pl-1">
          {block.items.map((item, i) => (
            <li
              key={i}
              className="flex items-start gap-2.5 text-base leading-relaxed text-foreground/90"
            >
              <span
                className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )

    case 'image':
      return (
        <figure key={index} className="my-7 overflow-hidden rounded-xl border border-border">
          <div className="relative aspect-[16/9] w-full bg-secondary">
            <Image
              src={block.src}
              alt={block.alt}
              fill
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="object-cover"
            />
          </div>
          {block.caption && (
            <figcaption className="bg-secondary/50 px-4 py-2.5 text-center text-xs text-muted-foreground">
              {block.caption}
            </figcaption>
          )}
        </figure>
      )

    case 'youtube':
      return (
        <figure key={index} className="my-7 overflow-hidden rounded-xl border border-border">
          <div className="relative aspect-video w-full bg-black">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${block.videoId}`}
              title={block.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
              className="absolute inset-0 size-full border-0"
            />
          </div>
          {block.caption && (
            <figcaption className="bg-secondary/50 px-4 py-2.5 text-center text-xs text-muted-foreground">
              {block.caption}
            </figcaption>
          )}
        </figure>
      )

    case 'quote':
      return (
        <blockquote
          key={index}
          className="my-6 rounded-r-xl border-l-4 border-brand bg-brand-soft/50 px-5 py-4 text-base leading-relaxed font-medium text-primary"
        >
          {block.text}
        </blockquote>
      )
  }
}

export function ArticleDetailClient({
  article,
  relatedArticles,
}: {
  article: Article
  relatedArticles: Article[]
}) {
  const { lang } = useLanguage()
  const t = copy[lang]
  const data = article[lang]

  const isBlog = article.category === 'blog'
  const categoryLabel = isBlog ? t.blog : t.news
  const categoryHref = isBlog ? '/blog-nhan-su' : '/tin-tuc'

  const tocItems = data.blocks.filter(
    (b): b is Extract<ArticleBlock, { type: 'heading' }> =>
      b.type === 'heading' && b.level === 2 && Boolean(b.id),
  )

  return (
    <>
      {/* Header Banner */}
      <section className="border-b border-border bg-primary py-12 text-primary-foreground md:py-16">
        <div className="mx-auto max-w-7xl px-6">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs text-primary-foreground/75"
          >
            <Link href="/" className="transition-colors hover:text-primary-foreground">
              {t.home}
            </Link>
            <ChevronRight className="size-3.5" aria-hidden="true" />
            <Link
              href={categoryHref}
              className="transition-colors hover:text-primary-foreground"
            >
              {categoryLabel}
            </Link>
            <ChevronRight className="size-3.5" aria-hidden="true" />
            <span className="truncate font-medium text-primary-foreground">
              {data.title}
            </span>
          </nav>

          <div className="max-w-4xl">
            <span className="inline-block rounded-full bg-brand px-3 py-1 text-xs font-semibold text-brand-foreground">
              {categoryLabel}
            </span>
            <h1 className="mt-4 text-2xl leading-tight font-bold tracking-tight text-balance md:text-4xl">
              {data.title}
            </h1>
            <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-primary-foreground/80">
              <span className="inline-flex items-center gap-1.5">
                <User className="size-3.5 text-brand" aria-hidden="true" />
                {article.author}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="size-3.5 text-brand" aria-hidden="true" />
                {article.publishedAt}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="size-3.5 text-brand" aria-hidden="true" />
                {article.readTimeMinutes} {t.minRead}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Body + Sidebar */}
      <section className="bg-secondary/30 py-12 md:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-12">
          {/* Article Body */}
          <article className="lg:col-span-8">
            <div className="rounded-2xl border border-border bg-background p-6 shadow-xs md:p-10">
              {/* Cover Image */}
              <div className="relative mb-6 aspect-[16/9] overflow-hidden rounded-xl border border-border bg-secondary">
                <Image
                  src={article.coverImage}
                  alt={article.coverAlt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  className="object-cover"
                />
              </div>

              <p className="text-base leading-relaxed font-medium text-muted-foreground md:text-lg">
                {data.summary}
              </p>

              <div className="mt-6 border-t border-border pt-2">
                {data.blocks.map((block, index) => renderBlock(block, index))}
              </div>
            </div>

            <div className="mt-6">
              <Link
                href={categoryHref}
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-brand"
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
                {t.backToList}
              </Link>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="flex flex-col gap-6 lg:col-span-4">
            {tocItems.length > 0 && (
              <div className="rounded-2xl border border-border bg-background p-6 shadow-xs">
                <h2 className="text-base font-bold text-primary">{t.tocTitle}</h2>
                <ul className="mt-3 flex flex-col gap-2.5 text-sm">
                  {tocItems.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="text-muted-foreground transition-colors hover:text-brand"
                      >
                        {item.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <ServicesNavCard />

            {relatedArticles.length > 0 && (
              <div className="rounded-2xl border border-border bg-background p-6 shadow-xs">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-base font-bold text-primary">{t.relatedTitle}</h2>
                  <Link
                    href={categoryHref}
                    className="text-xs font-semibold text-brand hover:underline"
                  >
                    {t.viewAll}
                  </Link>
                </div>
                <div className="mt-4 flex flex-col gap-4">
                  {relatedArticles.map((rel) => {
                    const relData = rel[lang]
                    return (
                      <Link
                        key={rel.id}
                        href={`${categoryHref}/${rel.slug}`}
                        className="group flex items-start gap-3 rounded-xl p-1.5 transition-colors hover:bg-secondary/60"
                      >
                        <div className="relative size-16 shrink-0 overflow-hidden rounded-lg border border-border bg-secondary">
                          <Image
                            src={rel.coverImage}
                            alt={rel.coverAlt}
                            fill
                            sizes="64px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="line-clamp-2 text-sm font-semibold text-foreground transition-colors group-hover:text-brand">
                            {relData.title}
                          </p>
                          <p className="mt-1 inline-flex items-center gap-1 text-xs text-brand">
                            {t.readMore}
                            <ArrowRight className="size-3" aria-hidden="true" />
                          </p>
                        </div>
                      </Link>
                    )
                  })}
                </div>
              </div>
            )}
          </aside>
        </div>
      </section>
    </>
  )
}
