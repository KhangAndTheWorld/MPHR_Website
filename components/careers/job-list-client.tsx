'use client'

import { useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import {
  ArrowRight,
  Briefcase,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Search,
  Wallet,
} from 'lucide-react'
import { SectionHeading } from '@/components/site/section-heading'
import {
  getEmploymentTypeLabel,
  getOpenJobs,
  type EmploymentType,
} from '@/lib/jobs-data'
import { useLanguage } from '@/lib/language-context'
import { cn } from '@/lib/utils'

const JOBS_PER_PAGE = 10

const copy = {
  vi: {
    breadcrumbHome: 'Trang chủ',
    breadcrumbCurrent: 'Tuyển dụng',
    eyebrow: 'Cơ hội nghề nghiệp tại MPHR',
    heroTitle: 'Danh sách vị trí đang tuyển dụng',
    heroDesc:
      'Khám phá các cơ hội việc làm toàn thời gian và bán thời gian tại MPHR cùng mạng lưới đối tác doanh nghiệp uy tín trên toàn quốc.',
    sectionEyebrow: 'Vị trí đang mở',
    sectionTitle: 'Tìm công việc phù hợp với bạn',
    sectionDesc:
      'Lọc theo hình thức làm việc hoặc khu vực để chọn vị trí phù hợp nhất và gửi CV trực tuyến.',
    searchPlaceholder: 'Tìm theo tên công việc, khu vực, đối tác...',
    filterAll: 'Tất cả',
    filterFullTime: 'Toàn thời gian',
    filterPartTime: 'Bán thời gian',
    resultsCount: (n: number) => `Hiển thị ${n} vị trí phù hợp`,
    emptyTitle: 'Không tìm thấy vị trí phù hợp',
    emptyDesc: 'Thử thay đổi từ khóa tìm kiếm hoặc bộ lọc hình thức làm việc.',
    resetFilter: 'Xem tất cả vị trí',
    salaryLabel: 'Mức lương',
    deadlineLabel: 'Hạn nộp',
    applyNow: 'Ứng tuyển ngay',
    prevPage: 'Trang trước',
    nextPage: 'Trang sau',
    pageInfo: (page: number, total: number) => `Trang ${page} / ${total}`,
  },
  en: {
    breadcrumbHome: 'Home',
    breadcrumbCurrent: 'Careers',
    eyebrow: 'Careers at MPHR',
    heroTitle: 'Open Positions',
    heroDesc:
      'Explore full-time and part-time career opportunities at MPHR and with our trusted enterprise partners nationwide.',
    sectionEyebrow: 'Open Roles',
    sectionTitle: 'Find a role that fits you',
    sectionDesc:
      'Filter by employment type or location to find your next opportunity and submit your CV online.',
    searchPlaceholder: 'Search by job title, location, partner...',
    filterAll: 'All',
    filterFullTime: 'Full-time',
    filterPartTime: 'Part-time',
    resultsCount: (n: number) => `Showing ${n} open position${n === 1 ? '' : 's'}`,
    emptyTitle: 'No matching positions found',
    emptyDesc: 'Try adjusting your search keywords or employment type filter.',
    resetFilter: 'Show all positions',
    salaryLabel: 'Salary',
    deadlineLabel: 'Deadline',
    applyNow: 'Apply now',
    prevPage: 'Previous',
    nextPage: 'Next',
    pageInfo: (page: number, total: number) => `Page ${page} of ${total}`,
  },
} as const

export function JobListClient() {
  const { lang } = useLanguage()
  const t = copy[lang]
  const jobs = useMemo(() => getOpenJobs(), [])

  const [query, setQuery] = useState('')
  const [typeFilter, setTypeFilter] = useState<'all' | EmploymentType>('all')
  const [currentPage, setCurrentPage] = useState(1)
  const listTopRef = useRef<HTMLElement>(null)

  const filteredJobs = useMemo(() => {
    const q = query.trim().toLowerCase()
    return jobs.filter((job) => {
      if (typeFilter !== 'all' && job.employmentType !== typeFilter) {
        return false
      }
      if (!q) return true
      const data = job[lang]
      return (
        data.title.toLowerCase().includes(q) ||
        data.area.toLowerCase().includes(q) ||
        data.department.toLowerCase().includes(q) ||
        (data.partner?.toLowerCase().includes(q) ?? false)
      )
    })
  }, [jobs, lang, query, typeFilter])

  const totalPages = Math.max(1, Math.ceil(filteredJobs.length / JOBS_PER_PAGE))
  const safePage = Math.min(currentPage, totalPages)
  const showPagination = filteredJobs.length > JOBS_PER_PAGE

  const paginatedJobs = useMemo(() => {
    const start = (safePage - 1) * JOBS_PER_PAGE
    return filteredJobs.slice(start, start + JOBS_PER_PAGE)
  }, [filteredJobs, safePage])

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
    listTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const filterButtons: { key: 'all' | EmploymentType; label: string }[] = [
    { key: 'all', label: t.filterAll },
    { key: 'full-time', label: t.filterFullTime },
    { key: 'part-time', label: t.filterPartTime },
  ]

  return (
    <>
      {/* Hero Header */}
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

      {/* Job Listing Section */}
      <section ref={listTopRef} className="bg-secondary/40 py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            id="danh-sach-tuyen-dung"
            eyebrow={t.sectionEyebrow}
            title={t.sectionTitle}
            description={t.sectionDesc}
          />

          {/* Search & Filters */}
          <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-border bg-background p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between">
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

            <div
              className="flex flex-wrap items-center gap-2"
              role="group"
              aria-label="Employment type filter"
            >
              {filterButtons.map((btn) => {
                const active = typeFilter === btn.key
                return (
                  <button
                    key={btn.key}
                    type="button"
                    onClick={() => {
                      setTypeFilter(btn.key)
                      setCurrentPage(1)
                    }}
                    aria-pressed={active}
                    className={cn(
                      'cursor-pointer rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors',
                      active
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
                    )}
                  >
                    {btn.label}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-sm font-medium text-muted-foreground">
            <p>{t.resultsCount(filteredJobs.length)}</p>
            {showPagination && <p>{t.pageInfo(safePage, totalPages)}</p>}
          </div>

          {/* Job Cards Grid */}
          {filteredJobs.length === 0 ? (
            <div className="mt-6 flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-background px-6 py-16 text-center">
              <Briefcase className="size-10 text-muted-foreground/60" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-semibold text-primary">{t.emptyTitle}</h3>
              <p className="mt-1 max-w-md text-sm text-muted-foreground">{t.emptyDesc}</p>
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  setTypeFilter('all')
                  setCurrentPage(1)
                }}
                className="mt-5 cursor-pointer rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-brand-foreground transition-opacity hover:opacity-90"
              >
                {t.resetFilter}
              </button>
            </div>
          ) : (
            <>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                {paginatedJobs.map((job) => {
                const data = job[lang]
                const isFullTime = job.employmentType === 'full-time'

                return (
                  <article
                    key={job.id}
                    className="group flex flex-col rounded-2xl border border-border bg-background p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/60 hover:shadow-md"
                  >
                    {/* Title */}
                    <h3 className="text-lg leading-snug font-bold text-primary transition-colors group-hover:text-brand md:text-xl">
                      <Link href={`/tuyen-dung/${job.slug}`} className="focus:outline-none">
                        {data.title}
                      </Link>
                    </h3>

                    {/* Immediately below title: Area & Employment Type */}
                    <div className="mt-3 flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 rounded-md bg-secondary px-2.5 py-1 text-xs font-medium text-foreground">
                        <MapPin className="size-3.5 text-brand" aria-hidden="true" />
                        {data.area}
                      </span>
                      <span
                        className={cn(
                          'inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold',
                          isFullTime
                            ? 'bg-brand-soft text-brand'
                            : 'bg-primary/10 text-primary',
                        )}
                      >
                        <Clock className="size-3.5" aria-hidden="true" />
                        {getEmploymentTypeLabel(job.employmentType, lang)}
                      </span>
                    </div>

                    {/* Summary */}
                    <p className="mt-4 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                      {data.summary}
                    </p>

                    {/* Key metadata */}
                    <div className="mt-5 grid grid-cols-1 gap-2 border-t border-border pt-4 text-xs sm:grid-cols-2">
                      <div className="flex items-center gap-2 text-foreground">
                        <Wallet
                          className="size-4 shrink-0 text-muted-foreground"
                          aria-hidden="true"
                        />
                        <span className="truncate font-medium">{data.salary}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Calendar className="size-4 shrink-0" aria-hidden="true" />
                        <span>
                          {t.deadlineLabel}: {data.deadline}
                        </span>
                      </div>
                    </div>

                    {/* Bottom CTA: Ứng tuyển ngay */}
                    <div className="mt-6 pt-2">
                      <Link
                        href={`/tuyen-dung/${job.slug}#ung-tuyen`}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-brand-foreground transition-opacity hover:opacity-90 sm:w-auto"
                      >
                        {t.applyNow}
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                )
              })}
              </div>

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

                  {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
                    (page) => {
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
                    },
                  )}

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
            </>
          )}
        </div>
      </section>
    </>
  )
}
