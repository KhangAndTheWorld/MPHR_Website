import { researchMethods } from '@/lib/site-data'
import { cn } from '@/lib/utils'
import { ContentHeading } from './content-heading'

export function ResearchMethods() {
  return (
    <section
      id="phuong-thuc"
      aria-labelledby="research-methods-title"
      className="flex flex-col gap-8"
    >
      <ContentHeading
        id="research-methods-title"
        eyebrow="Phương pháp triển khai"
        title="Phương thức khảo sát & nghiên cứu thị trường của MPHR"
        description="Kết hợp linh hoạt năm phương thức thu thập dữ liệu truyền thống và công nghệ số để bảo đảm độ phủ mẫu, tốc độ và tính xác thực cao nhất."
      />

      <div className="rounded-2xl bg-primary p-6 text-primary-foreground md:p-8">
        <ul className="grid gap-6 md:grid-cols-2">
          {researchMethods.map((method, index) => {
            const Icon = method.icon
            const isLastOdd =
              researchMethods.length % 2 === 1 &&
              index === researchMethods.length - 1
            return (
              <li
                key={method.code}
                className={cn(
                  'flex flex-col gap-3 rounded-xl border border-primary-foreground/15 bg-primary-foreground/5 p-5',
                  isLastOdd && 'md:col-span-2',
                )}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="flex size-10 items-center justify-center rounded-lg bg-brand text-brand-foreground">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-semibold tracking-wider text-primary-foreground/60">
                    {method.code}
                  </span>
                </div>
                <h3 className="text-base font-semibold">{method.title}</h3>
                <p className="text-sm leading-relaxed text-primary-foreground/75">
                  {method.description}
                </p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
