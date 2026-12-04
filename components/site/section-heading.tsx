import { cn } from '@/lib/utils'

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  inverted = false,
}: {
  id: string
  eyebrow: string
  title: string
  description?: string
  inverted?: boolean
}) {
  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
      <div className="flex max-w-2xl flex-col gap-3">
        <span className="text-sm font-semibold tracking-wide text-brand uppercase">
          {eyebrow}
        </span>
        <h2
          id={id}
          className={cn(
            'text-3xl leading-tight font-bold tracking-tight text-balance md:text-4xl',
            inverted ? 'text-primary-foreground' : 'text-primary',
          )}
        >
          {title}
        </h2>
      </div>
      {description && (
        <p
          className={cn(
            'max-w-md text-base leading-relaxed text-pretty',
            inverted ? 'text-primary-foreground/75' : 'text-muted-foreground',
          )}
        >
          {description}
        </p>
      )}
    </div>
  )
}
