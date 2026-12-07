import { Check, Plus } from 'lucide-react'
import { recruitmentPackages } from '@/lib/site-data'
import { ContentHeading } from './content-heading'

export function RecruitmentPackages() {
  return (
    <section
      id="goi-dich-vu"
      aria-labelledby="recruitment-packages-title"
      className="flex flex-col gap-8"
    >
      <ContentHeading
        id="recruitment-packages-title"
        eyebrow="Giải pháp cung ứng"
        title="Các dịch vụ tuyển dụng nhân sự tại MPHR"
        description="Hệ sinh thái dịch vụ tuyển dụng đa dạng từ lao động phổ thông, nhân sự trung – cao cấp đến thuê ngoài trọn quy trình (RPO), cam kết đúng thời hạn và tuân thủ pháp luật."
      />

      <ul className="grid gap-4 sm:grid-cols-2">
        {recruitmentPackages.map((pkg) => {
          const Icon = pkg.icon
          return (
            <li
              key={pkg.title}
              className="flex flex-col gap-5 rounded-2xl border border-border bg-card p-6 transition-colors hover:border-brand"
            >
              <span className="flex size-11 items-center justify-center rounded-xl bg-brand-soft text-brand">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-1.5">
                <h3 className="text-lg font-semibold text-card-foreground">
                  {pkg.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {pkg.description}
                </p>
              </div>
              <ul className="mt-auto flex flex-col gap-2 border-t border-border pt-4">
                {pkg.scope.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm text-card-foreground"
                  >
                    <Check
                      className="size-4 shrink-0 text-brand"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          )
        })}
      </ul>

      <div className="flex flex-col gap-4 rounded-2xl border border-dashed border-brand/50 bg-brand-soft p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand text-brand-foreground">
            <Plus className="size-5" aria-hidden="true" />
          </span>
          <div className="flex flex-col gap-1">
            <h3 className="font-semibold text-primary">
              Gói tuyển dụng thiết kế theo nhu cầu
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Cần triển khai chiến dịch tuyển dụng số lượng lớn hoặc tìm kiếm
              nhân sự cấp cao? MPHR xây dựng phương án riêng theo ngân sách và
              tiến độ của bạn.
            </p>
          </div>
        </div>
        <a
          href="#lien-he"
          className="shrink-0 rounded-lg bg-primary px-5 py-3 text-center text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
        >
          Nhận báo giá
        </a>
      </div>
    </section>
  )
}
