import Link from 'next/link'
import { cn } from '@/lib/utils'

type LogoProps = {
  size?: 'sm' | 'lg'
  href?: string
  className?: string
}

export function Logo({ size = 'sm', href = '/', className }: LogoProps) {
  const large = size === 'lg'
  return (
    <Link
      href={href}
      aria-label="Giftr home"
      className={cn('inline-flex items-center text-foreground', large ? 'gap-0.5' : 'gap-1', className)}
    >
      <span
        aria-hidden="true"
        className={cn(
          'relative grid place-items-center font-serif font-bold leading-none text-primary',
          large ? 'size-16 text-6xl md:size-20 md:text-8xl' : 'size-10 text-4xl',
        )}
      >
        <span
          className={cn(
            'absolute top-0 rotate-[22deg] rounded-[100%_100%_20%_100%] border-lavender',
            large ? 'left-2 h-4 w-8 border-[5px] md:left-3' : 'left-1.5 h-2.5 w-4.5 border-[3px]',
          )}
        />
        <span
          className={cn(
            'absolute top-0 -rotate-[22deg] rounded-[100%_100%_100%_20%] border-lavender',
            large ? 'right-1 h-4 w-8 border-[5px] md:right-2' : 'right-1 h-2.5 w-4.5 border-[3px]',
          )}
        />
        G
      </span>
      <span
        aria-hidden="true"
        className={cn(
          'font-serif font-bold',
          large ? 'text-6xl tracking-[-0.06em] md:text-8xl' : 'text-3xl tracking-[-0.05em]',
        )}
      >
        iftr
      </span>
    </Link>
  )
}
