import { Check } from 'lucide-react'
import { staffingRoles } from '@/lib/site-data'
import { ContentHeading } from './content-heading'

export function StaffingRoles() {
  return (
    <section
      id="vi-tri-cung-ung"
      aria-labelledby="roles-title"
      className="flex flex-col gap-8"
    >
      <ContentHeading
        id="roles-title"
        eyebrow="Năng lực cung ứng"
        title="Một số vị trí MPHR đang cung ứng nguồn nhân lực"
        description="Nguồn nhân sự được tuyển chọn kỹ lưỡng về nghiệp vụ, kỹ năng mềm và tác phong chuyên nghiệp trước khi bàn giao."
      />

      <ul className="grid gap-4 sm:grid-cols-2">
        {staffingRoles.map((role) => {
          const Icon = role.icon
          return (
            <li
              key={role.title}
              className="flex flex-col gap-5 rounded-2xl bg-secondary p-6"
            >
              <div className="flex items-start gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="font-semibold text-primary">{role.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {role.summary}
                  </p>
                </div>
              </div>
              <ul className="flex flex-col gap-2 border-t border-border pt-4">
                {role.requirements.map((req) => (
                  <li
                    key={req}
                    className="flex items-start gap-2 text-sm text-foreground"
                  >
                    <Check
                      className="mt-0.5 size-4 shrink-0 text-brand"
                      aria-hidden="true"
                    />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
