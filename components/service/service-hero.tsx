import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Check, ChevronRight, Phone } from 'lucide-react'
import { contact } from '@/lib/site-data'

const assurances = [
  'Phản hồi trong 24 giờ',
  'Bảo mật dữ liệu nhân sự',
  'Tuân thủ pháp luật lao động',
]

export function ServiceHero() {
  return (
    <section
      aria-labelledby="service-title"
      className="border-b border-border bg-secondary"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 pt-8 pb-16 md:pb-20">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
            <li>
              <Link href="/" className="hover:text-primary">
                Trang chủ
              </Link>
            </li>
            <ChevronRight className="size-3.5" aria-hidden="true" />
            <li>
              <Link href="/#dich-vu" className="hover:text-primary">
                Dịch vụ
              </Link>
            </li>
            <ChevronRight className="size-3.5" aria-hidden="true" />
            <li aria-current="page" className="font-medium text-foreground">
              Quản lý & chi hộ tiền lương
            </li>
          </ol>
        </nav>

        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="flex flex-col gap-7 lg:col-span-6">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground">
              <span className="size-1.5 rounded-full bg-brand" aria-hidden="true" />
              Payroll Service
            </span>
            <h1
              id="service-title"
              className="text-4xl leading-tight font-bold tracking-tight text-balance text-primary md:text-5xl"
            >
              Quản lý & chi hộ tiền lương, chính sách nhân sự
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
              Xu hướng outsource mới tại Việt Nam: MPHR đảm nhận toàn bộ tiền
              lương, bảo hiểm và thuế TNCN — giúp doanh nghiệp tiết kiệm chi phí
              nhân sự mà vận hành vẫn trơn tru, đúng hạn và minh bạch.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#lien-he"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                Nhận báo giá
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
              <a
                href={contact.hotlineHref}
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-6 py-3.5 text-sm font-semibold text-foreground transition-colors hover:border-brand hover:text-brand"
              >
                <Phone className="size-4" aria-hidden="true" />
                {contact.hotline}
              </a>
            </div>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 border-t border-border pt-6">
              {assurances.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-sm text-foreground"
                >
                  <Check className="size-4 text-brand" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border shadow-xl">
              <Image
                src="/images/service-payroll.png"
                alt="Chuyên viên tiền lương MPHR rà soát bảng lương trên màn hình máy tính"
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 left-4 flex items-center gap-4 rounded-xl border border-border bg-card p-4 shadow-lg md:-left-6">
              <span className="flex size-11 flex-col items-center justify-center rounded-lg bg-brand text-brand-foreground">
                <span className="text-[10px] leading-none font-medium uppercase">
                  Ngày
                </span>
                <span className="text-base leading-tight font-bold">10</span>
              </span>
              <span className="flex flex-col">
                <span className="text-xs font-medium text-brand">
                  Chu kỳ hằng tháng
                </span>
                <span className="text-sm font-semibold text-card-foreground">
                  Lương chi trả đúng hạn
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
