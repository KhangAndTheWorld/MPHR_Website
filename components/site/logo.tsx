import Link from 'next/link'
import { cn } from '@/lib/utils'

export function Logo({
  className,
  inverted = false,
}: {
  className?: string
  inverted?: boolean
}) {
  return (
    <Link
      href="/"
      className={cn('flex items-center gap-3', className)}
      aria-label="MPHR – Trang chủ"
    >
      <span
        aria-hidden="true"
        className={cn(
          'relative flex size-10 items-center justify-center overflow-hidden rounded-lg text-base font-bold tracking-tight',
          inverted
            ? 'bg-primary-foreground text-primary'
            : 'bg-primary text-primary-foreground',
        )}
      >
        MP
        <span className="absolute right-0 bottom-0 h-1.5 w-full bg-brand" />
      </span>
      <span
        className={cn(
          'flex flex-col text-sm leading-tight font-semibold',
          inverted ? 'text-primary-foreground' : 'text-primary',
        )}
      >
        <span>Human</span>
        <span className="text-brand">Resources</span>
      </span>
    </Link>
  )
}
