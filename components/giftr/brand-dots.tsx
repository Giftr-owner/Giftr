import { cn } from '@/lib/utils'

const colors = ['bg-lavender', 'bg-blush', 'bg-peach', 'bg-mint', 'bg-sky']

export function BrandDots({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn('flex justify-center gap-3', className)}>
      {colors.map((color) => (
        <span key={color} className={cn('size-3 rounded-full', color)} />
      ))}
    </div>
  )
}
