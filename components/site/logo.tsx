import Image from 'next/image'
import Link from 'next/link'
import { cn } from '@/lib/utils'

export function Logo({
  className,
  inverted = false,
  priority = false,
}: {
  className?: string
  inverted?: boolean
  priority?: boolean
}) {
  return (
    <Link
      href="/"
      className={cn(
        'inline-flex w-fit shrink-0 items-center',
        inverted && 'rounded-xl bg-background px-4 py-2.5 shadow-sm',
        className,
      )}
      aria-label="MPHR – Trang chủ"
    >
      <Image
        src="/images/logo_mphr.png"
        alt="MPHR – MP Human Resources"
        width={1088}
        height={346}
        priority={priority}
        className={cn(
          'w-auto object-contain',
          inverted ? 'h-9 sm:h-10 md:h-11' : 'h-9 sm:h-10 md:h-12',
        )}
      />
    </Link>
  )
}
