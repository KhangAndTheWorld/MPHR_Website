import { recruitmentAdvantages } from '@/lib/site-data'
import { ContentHeading } from './content-heading'

export function RecruitmentAdvantages() {
  return (
    <section
      id="tai-sao-chon"
      aria-labelledby="recruitment-advantages-title"
      className="flex flex-col gap-8"
    >
      <ContentHeading
        id="recruitment-advantages-title"
        eyebrow="Lợi thế khác biệt"
        title="Tại sao nên chọn dịch vụ tuyển dụng nhân sự trọn gói tại MPHR?"
        description="Tiền thân là MP Telecom với 19 năm kinh nghiệm BPO, MPHR sở hữu đội ngũ chuyên viên tuyển dụng chuyên sâu và kho dữ liệu ứng viên đa ngành trên toàn quốc."
      />

      <ul className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 xl:grid-cols-3">
        {recruitmentAdvantages.map((item) => {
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
