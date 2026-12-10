'use client'

import { useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileText,
  Mail,
  Phone,
  Search,
} from 'lucide-react'
import { ServicesNavCard } from '@/components/articles/services-nav-card'
import {
  getArticlesByCategory,
  type ArticleCategory,
} from '@/lib/articles-data'
import { useSiteData } from '@/lib/i18n'
import { useLanguage } from '@/lib/language-context'
import { cn } from '@/lib/utils'

const POSTS_PER_PAGE = 5

const categoryConfig = {
  blog: {
    basePath: '/blog-nhan-su',
    vi: {
      breadcrumbHome: 'Trang chủ',
      breadcrumbCurrent: 'Blog nhân sự',
      eyebrow: 'Kiến thức & Kinh nghiệm HR',
      heroTitle: 'Blog nhân sự',
      heroDesc:
        'Nơi đồng hành cùng nhà tuyển dụng và ứng viên chia sẻ kiến thức Quản trị nguồn nhân lực, Tuyển dụng – Đào tạo, kỹ năng phỏng vấn và các giải pháp phần mềm nhân sự hiện đại.',
      searchPlaceholder: 'Tìm bài viết trong Blog nhân sự...',
      resultsCount: (n: number) => `Hiển thị ${n} bài viết`,
      pageInfo: (p: number, total: number) => `Trang ${p} / ${total}`,
      readMore: 'Xem thêm',
      minRead: 'phút đọc',
      emptyTitle: 'Không tìm thấy bài viết phù hợp',
      emptyDesc: 'Thử thay đổi từ khóa tìm kiếm để xem thêm các bài viết khác.',
      resetFilter: 'Xem tất cả bài viết',
      prevPage: 'Trang trước',
      nextPage: 'Tiếp theo',
      ctaEyebrow: 'Tư vấn nhân sự miễn phí',
      ctaTitle: 'Nhận tư vấn miễn phí giải pháp nhân sự phù hợp cho doanh nghiệp',
      ctaEmailSubject: 'Tư vấn giải pháp nhân sự MPHR',
    },
    en: {
      breadcrumbHome: 'Home',
      breadcrumbCurrent: 'HR Blog',
      eyebrow: 'HR Knowledge & Insights',
      heroTitle: 'HR Blog',
      heroDesc:
        'Practical insights for recruiters, HR leaders, and candidates covering talent acquisition, workforce management, interview tips, and modern HR technology.',
      searchPlaceholder: 'Search HR Blog articles...',
      resultsCount: (n: number) => `Showing ${n} article${n === 1 ? '' : 's'}`,
      pageInfo: (p: number, total: number) => `Page ${p} of ${total}`,
      readMore: 'Read more',
      minRead: 'min read',
      emptyTitle: 'No matching articles found',
      emptyDesc: 'Try adjusting your search keywords.',
      resetFilter: 'Show all articles',
      prevPage: 'Previous',
      nextPage: 'Next',
      ctaEyebrow: 'Free HR consultation',
      ctaTitle: 'Get a free tailored HR consultation for your business',
      ctaEmailSubject: 'MPHR HR Consultation Inquiry',
    },
  },
  news: {
    basePath: '/tin-tuc',
    vi: {
      breadcrumbHome: 'Trang chủ',
      breadcrumbCurrent: 'Tin tức',
      eyebrow: 'Cập nhật từ MPHR',
      heroTitle: 'Tin tức',
      heroDesc:
        'Cập nhật nhanh chóng thông tin về giải pháp nhân sự, xu hướng BPO, quy định quản trị nguồn nhân lực và các hoạt động nổi bật trong hệ sinh thái MPHR.',
      searchPlaceholder: 'Tìm kiếm tin tức...',
      resultsCount: (n: number) => `Hiển thị ${n} tin tức`,
      pageInfo: (p: number, total: number) => `Trang ${p} / ${total}`,
      readMore: 'Xem thêm',
      minRead: 'phút đọc',
      emptyTitle: 'Không tìm thấy tin tức phù hợp',
      emptyDesc: 'Thử thay đổi từ khóa tìm kiếm để xem thêm các tin tức khác.',
      resetFilter: 'Xem tất cả tin tức',
      prevPage: 'Trang trước',
      nextPage: 'Tiếp theo',
      ctaEyebrow: 'Tư vấn nhân sự miễn phí',
      ctaTitle: 'Nhận tư vấn miễn phí giải pháp nhân sự phù hợp cho doanh nghiệp',
      ctaEmailSubject: 'Tư vấn giải pháp nhân sự MPHR',
    },
    en: {
      breadcrumbHome: 'Home',
      breadcrumbCurrent: 'News',
      eyebrow: 'MPHR Updates',
      heroTitle: 'News',
      heroDesc:
        'Stay up to date with HR outsourcing trends, BPO insights, labor compliance updates, and key milestones across the MPHR ecosystem.',
      searchPlaceholder: 'Search news articles...',
      resultsCount: (n: number) => `Showing ${n} article${n === 1 ? '' : 's'}`,
      pageInfo: (p: number, total: number) => `Page ${p} of ${total}`,
      readMore: 'Read more',
      minRead: 'min read',
      emptyTitle: 'No matching news found',
      emptyDesc: 'Try adjusting your search keywords.',
      resetFilter: 'Show all news',
      prevPage: 'Previous',
      nextPage: 'Next',
      ctaEyebrow: 'Free HR consultation',
      ctaTitle: 'Get a free tailored HR consultation for your business',
      ctaEmailSubject: 'MPHR HR Consultation Inquiry',
    },
  },
} as const

export function ArticleListClient({ category }: { category: ArticleCategory }) {
  const { lang } = useLanguage()
  const { contact } = useSiteData()
  const config = categoryConfig[category]
  const t = config[lang]
  const basePath = config.basePath

  const articles = useMemo(() => getArticlesByCategory(category), [category])
  const [query, setQuery] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const listTopRef = useRef<HTMLElement>(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return articles
    return articles.filter((item) => {
      const data = item[lang]
      return (
        data.title.toLowerCase().includes(q) ||
        data.summary.toLowerCase().includes(q)
      )
    })
  }, [articles, lang, query])

  const totalPages = Math.max(1, Math.ceil(filtered.length / POSTS_PER_PAGE))
  const safePage = Math.min(currentPage, totalPages)
  const showPagination = filtered.length > POSTS_PER_PAGE

  const paginated = useMemo(() => {
    const start = (safePage - 1) * POSTS_PER_PAGE
    return filtered.slice(start, start + POSTS_PER_PAGE)
  }, [filtered, safePage])

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
    listTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      {/* Hero Banner */}
      <section className="border-b border-border bg-primary py-14 text-primary-foreground md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 text-xs text-primary-foreground/75"
          >
            <Link href="/" className="transition-colors hover:text-primary-foreground">
              {t.breadcrumbHome}
            </Link>
            <ChevronRight className="size-3.5" aria-hidden="true" />
            <span className="font-medium text-primary-foreground">
              {t.breadcrumbCurrent}
            </span>
          </nav>

          <div className="max-w-3xl">
            <span className="text-sm font-semibold tracking-wide text-brand uppercase">
              {t.eyebrow}
            </span>
            <h1 className="mt-3 text-3xl leading-tight font-bold tracking-tight text-balance md:text-5xl">
              {t.heroTitle}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-pretty text-primary-foreground/80 md:text-lg">
              {t.heroDesc}
            </p>
          </div>
        </div>
      </section>

      {/* Article List + Right Sidebar */}
      <section ref={listTopRef} className="bg-secondary/40 py-14 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {/* Search Bar */}
            <div className="flex flex-col gap-4 rounded-2xl border border-border bg-background p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setCurrentPage(1)
                }}
                placeholder={t.searchPlaceholder}
                aria-label={t.searchPlaceholder}
                className="h-10 w-full rounded-lg border border-input bg-background pr-4 pl-10 text-sm text-foreground placeholder:text-muted-foreground focus:border-brand focus:ring-2 focus:ring-brand/20 focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-3 text-xs font-medium text-muted-foreground sm:px-2">
              <span>{t.resultsCount(filtered.length)}</span>
              {showPagination && (
                <>
                  <span aria-hidden="true">•</span>
                  <span>{t.pageInfo(safePage, totalPages)}</span>
                </>
              )}
            </div>
          </div>

          {/* Articles List (5 items per page, thumbnail before title & description) */}
          {paginated.length === 0 ? (
            <div className="mt-8 flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-background px-6 py-16 text-center">
              <FileText className="size-10 text-muted-foreground/60" aria-hidden="true" />
              <h2 className="mt-4 text-lg font-semibold text-primary">{t.emptyTitle}</h2>
              <p className="mt-1 max-w-md text-sm text-muted-foreground">{t.emptyDesc}</p>
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  setCurrentPage(1)
                }}
                className="mt-5 cursor-pointer rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-brand-foreground transition-opacity hover:opacity-90"
              >
                {t.resetFilter}
              </button>
            </div>
          ) : (
            <div className="mt-8 flex flex-col gap-6">
              {paginated.map((article) => {
                const data = article[lang]
                const detailHref = `${basePath}/${article.slug}`

                return (
                  <article
                    key={article.id}
                    className="group overflow-hidden rounded-2xl border border-border bg-background shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/60 hover:shadow-md md:grid md:grid-cols-12"
                  >
                    {/* Thumbnail Image before Title & Description */}
                    <Link
                      href={detailHref}
                      className="relative block aspect-[16/10] overflow-hidden bg-secondary md:col-span-4 md:aspect-auto md:min-h-52"
                    >
                      <Image
                        src={article.coverImage}
                        alt={article.coverAlt}
                        fill
                        sizes="(min-width: 768px) 33vw, 100vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </Link>

                    {/* Title & Description */}
                    <div className="flex flex-col justify-between p-6 md:col-span-8">
                      <div>
                        <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar className="size-3.5 text-brand" aria-hidden="true" />
                            {article.publishedAt}
                          </span>
                          <span aria-hidden="true">•</span>
                          <span className="inline-flex items-center gap-1.5">
                            <Clock className="size-3.5 text-brand" aria-hidden="true" />
                            {article.readTimeMinutes} {t.minRead}
                          </span>
                        </div>

                        <h2 className="mt-2.5 text-xl leading-snug font-bold text-primary transition-colors group-hover:text-brand">
                          <Link href={detailHref}>{data.title}</Link>
                        </h2>

                        <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                          {data.summary}
                        </p>
                      </div>

                      <div className="mt-5 pt-2">
                        <Link
                          href={detailHref}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition-opacity hover:opacity-80"
                        >
                          {t.readMore}
                          <ArrowRight className="size-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          )}

          {/* Pagination */}
          {showPagination && (
            <nav
              aria-label="Pagination"
              className="mt-10 flex flex-wrap items-center justify-center gap-2"
            >
              <button
                type="button"
                disabled={safePage === 1}
                onClick={() => handlePageChange(safePage - 1)}
                className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-background px-3.5 text-sm font-medium text-foreground transition-colors hover:border-brand hover:text-brand disabled:pointer-events-none disabled:opacity-45"
              >
                <ChevronLeft className="size-4" aria-hidden="true" />
                <span className="hidden sm:inline">{t.prevPage}</span>
              </button>

              {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((page) => {
                const isActive = page === safePage
                return (
                  <button
                    key={page}
                    type="button"
                    onClick={() => handlePageChange(page)}
                    aria-current={isActive ? 'page' : undefined}
                    className={cn(
                      'inline-flex size-10 cursor-pointer items-center justify-center rounded-lg text-sm font-semibold transition-colors',
                      isActive
                        ? 'bg-brand text-brand-foreground shadow-xs'
                        : 'border border-border bg-background text-foreground hover:border-brand hover:text-brand',
                    )}
                  >
                    {page}
                  </button>
                )
              })}

              <button
                type="button"
                disabled={safePage === totalPages}
                onClick={() => handlePageChange(safePage + 1)}
                className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-background px-3.5 text-sm font-medium text-foreground transition-colors hover:border-brand hover:text-brand disabled:pointer-events-none disabled:opacity-45"
              >
                <span className="hidden sm:inline">{t.nextPage}</span>
                <ChevronRight className="size-4" aria-hidden="true" />
              </button>
            </nav>
          )}
          </div>

          {/* Right Sidebar: CTA + Services Navigation Card */}
          <aside className="flex flex-col gap-6 lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            <div className="flex flex-col gap-5 rounded-2xl bg-primary p-6 text-primary-foreground shadow-xs">
              <div className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold tracking-wide text-brand uppercase">
                  {t.ctaEyebrow}
                </span>
                <p className="text-lg leading-snug font-semibold text-balance">
                  {t.ctaTitle}
                </p>
              </div>
              <a
                href={contact.hotlineHref}
                className="flex items-center justify-center gap-2 rounded-lg bg-brand py-3 text-sm font-semibold text-brand-foreground transition-opacity hover:opacity-90"
              >
                <Phone className="size-4" aria-hidden="true" />
                {contact.hotline}
              </a>
              <a
                href={`mailto:${contact.email}?subject=${encodeURIComponent(t.ctaEmailSubject)}`}
                className="flex items-center justify-center gap-2 text-sm text-primary-foreground/80 hover:text-primary-foreground"
              >
                <Mail className="size-4" aria-hidden="true" />
                {contact.email}
              </a>
            </div>

            <ServicesNavCard />
          </aside>
        </div>
      </section>
    </>
  )
}
