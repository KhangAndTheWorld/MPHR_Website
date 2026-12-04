import { ArrowRight, Mail, Phone } from 'lucide-react'
import { contact } from '@/lib/site-data'

export function ContactCta() {
  return (
    <section
      id="lien-he"
      aria-labelledby="cta-title"
      className="bg-background py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-10 rounded-3xl bg-brand-soft p-8 md:p-14 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex max-w-xl flex-col gap-4">
            <h2
              id="cta-title"
              className="text-3xl leading-tight font-bold tracking-tight text-balance text-primary md:text-4xl"
            >
              Sẵn sàng tối ưu nguồn lực cho doanh nghiệp của bạn?
            </h2>
            <p className="text-base leading-relaxed text-pretty text-muted-foreground">
              Chia sẻ nhu cầu của bạn — chuyên gia MPHR sẽ liên hệ trong vòng
              24 giờ làm việc để đề xuất giải pháp phù hợp.
            </p>
          </div>

          <div className="flex flex-col gap-4 lg:min-w-80">
            <a
              href={`mailto:${contact.email}?subject=Yêu cầu tư vấn dịch vụ nhân sự`}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-4 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Gửi yêu cầu tư vấn
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <div className="flex flex-col gap-3 rounded-xl bg-background p-5">
              <a
                href={contact.hotlineHref}
                className="flex items-center gap-3 text-sm font-semibold text-foreground hover:text-brand"
              >
                <Phone className="size-4 text-brand" aria-hidden="true" />
                {contact.hotline}
              </a>
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center gap-3 text-sm font-semibold text-foreground hover:text-brand"
              >
                <Mail className="size-4 text-brand" aria-hidden="true" />
                {contact.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
