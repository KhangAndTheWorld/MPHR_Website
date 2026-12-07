import { staffingAdvantages } from '@/lib/site-data'
import { ContentHeading } from './content-heading'

export function StaffingAdvantages() {
  return (
    <section
      id="loi-the"
      aria-labelledby="advantages-title"
      className="flex flex-col gap-8"
    >
      <ContentHeading
        id="advantages-title"
        eyebrow="Lợi thế của MPHR"
        title="Giá trị khác biệt khi đồng hành cùng MPHR"
        description="Sở hữu mạng lưới quan hệ rộng lớn cùng đội ngũ chuyên gia nhân sự giàu kinh nghiệm, MPHR giúp doanh nghiệp tối ưu chi phí và kiểm soát rủi ro pháp lý toàn diện."
      />

      <ul className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 xl:grid-cols-3">
        {staffingAdvantages.map((item) => {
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
