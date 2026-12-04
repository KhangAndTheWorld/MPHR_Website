import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

export function Careers() {
  return (
    <section
      id="tuyen-dung"
      aria-labelledby="careers-title"
      className="bg-background py-20 md:py-28"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border">
          <Image
            src="/images/careers.png"
            alt="Ứng viên bắt tay chuyên viên tuyển dụng sau buổi phỏng vấn"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col gap-6">
          <span className="text-sm font-semibold tracking-wide text-brand uppercase">
            Cơ hội việc làm
          </span>
          <h2
            id="careers-title"
            className="text-3xl leading-tight font-bold tracking-tight text-balance text-primary md:text-4xl"
          >
            Kết nối ứng viên với các tập đoàn và doanh nghiệp hàng đầu
          </h2>
          <p className="text-base leading-relaxed text-pretty text-muted-foreground">
            Hàng ngàn cơ hội việc làm tại các công ty lớn, tập đoàn đa quốc gia
            được MPHR cập nhật mỗi ngày — cùng chế độ đãi ngộ chất lượng dành
            cho những ứng viên sáng giá nhất.
          </p>
          <p className="text-base leading-relaxed text-pretty text-muted-foreground">
            Công ty Cổ phần Nguồn lực MP là nhà cung cấp dịch vụ chuyên nghiệp và
            giàu kinh nghiệm về giải pháp nhân sự, thành viên của MP Group.
          </p>
          <div className="flex flex-col gap-3 pt-2 sm:flex-row">
            <a
              href="#lien-he"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand px-6 py-3.5 text-sm font-semibold text-brand-foreground transition-opacity hover:opacity-90"
            >
              Tìm việc ngay
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href="#lien-he"
              className="inline-flex items-center justify-center rounded-lg border border-border px-6 py-3.5 text-sm font-semibold text-foreground transition-colors hover:border-primary"
            >
              Gửi CV của bạn
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
