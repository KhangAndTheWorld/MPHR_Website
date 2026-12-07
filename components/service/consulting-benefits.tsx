import { consultingBenefits } from '@/lib/site-data'
import { ContentHeading } from './content-heading'

export function ConsultingBenefits() {
  return (
    <section
      id="loi-ich"
      aria-labelledby="consulting-benefits-title"
      className="flex flex-col gap-8"
    >
      <ContentHeading
        id="consulting-benefits-title"
        eyebrow="Giá trị mang lại"
        title="Lợi ích của tư vấn giải pháp nhân sự dành cho doanh nghiệp"
        description="Chuẩn hoá hệ thống nhân sự từ gốc giúp doanh nghiệp nâng cao năng suất, cải thiện đãi ngộ và tối ưu nguồn lực vận hành."
      />

      <ul className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
        {consultingBenefits.map((item) => {
          const Icon = item.icon
          return (
            <li key={item.title} className="flex flex-col gap-4 bg-card p-6">
              <Icon className="size-6 text-brand" aria-hidden="true" />
              <div className="flex flex-col gap-1.5">
                <h3 className="font-semibold text-card-foreground">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
