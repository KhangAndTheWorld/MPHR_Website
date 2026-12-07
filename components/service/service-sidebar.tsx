import Link from 'next/link'
import { ArrowRight, Mail, Phone } from 'lucide-react'
import { payrollToc } from '@/lib/payroll-data'
import { contact, services, type TocItem } from '@/lib/site-data'
import { cn } from '@/lib/utils'

export type ServiceSidebarProps = {
  currentHref?: string
  toc?: TocItem[]
  ctaTitle?: string
  ctaEmailSubject?: string
}

export function ServiceSidebar({
  currentHref = '/dich-vu/quan-ly-chi-ho-tien-luong',
  toc = payrollToc,
  ctaTitle = 'Nhận phương án Payroll phù hợp trong 24 giờ',
  ctaEmailSubject = 'Tư vấn dịch vụ Payroll',
}: ServiceSidebarProps) {
  return (
    <aside className="flex flex-col gap-6 lg:sticky lg:top-36">
      <nav
        aria-label="Mục lục"
        className="hidden flex-col gap-3 rounded-2xl border border-border p-5 lg:flex"
      >
        <span className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          Nội dung
        </span>
        <ol className="flex flex-col gap-1 border-l border-border">
          {toc.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-sm text-muted-foreground transition-colors hover:border-brand hover:text-primary"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="flex flex-col gap-5 rounded-2xl bg-primary p-6 text-primary-foreground">
        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-semibold tracking-wide text-brand uppercase">
            Tư vấn miễn phí
          </span>
          <p className="text-lg leading-snug font-semibold text-balance">
            {ctaTitle}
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
          href={`mailto:${contact.email}?subject=${encodeURIComponent(ctaEmailSubject)}`}
          className="flex items-center justify-center gap-2 text-sm text-primary-foreground/80 hover:text-primary-foreground"
        >
          <Mail className="size-4" aria-hidden="true" />
          {contact.email}
        </a>
      </div>

      <nav
        aria-label="Dịch vụ khác"
        className="flex flex-col gap-3 rounded-2xl border border-border p-5"
      >
        <span className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          Dịch vụ doanh nghiệp
        </span>
        <ul className="flex flex-col">
          {services.map((service) => {
            const isCurrent = service.href === currentHref
            return (
              <li key={service.title}>
                <Link
                  href={service.href}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={cn(
                    'group flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors',
                    isCurrent
                      ? 'bg-brand-soft font-semibold text-brand'
                      : 'text-foreground hover:bg-secondary',
                  )}
                >
                  {service.title}
                  <ArrowRight
                    className={cn(
                      'size-4 shrink-0 transition-transform group-hover:translate-x-0.5',
                      isCurrent ? 'text-brand' : 'text-muted-foreground',
                    )}
                    aria-hidden="true"
                  />
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </aside>
  )
}
