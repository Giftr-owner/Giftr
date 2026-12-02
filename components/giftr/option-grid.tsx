import { cn } from '@/lib/utils'
import type { Choice } from '@/lib/giftr-data'

type OptionGridProps = {
  options: Choice[]
  selected: string
  onSelect: (value: string) => void
  label: string
}

export function OptionGrid({ options, selected, onSelect, label }: OptionGridProps) {
  return (
    <div role="radiogroup" aria-label={label} className="grid gap-3.5 sm:grid-cols-2">
      {options.map(({ label: optionLabel, description, icon: Icon }) => {
        const isSelected = selected === optionLabel
        return (
          <button
            key={optionLabel}
            type="button"
            role="radio"
            aria-checked={isSelected}
            onClick={() => onSelect(optionLabel)}
            className={cn(
              'flex items-center gap-4 rounded-2xl border bg-card p-5 text-left transition-all outline-none hover:-translate-y-px hover:border-ring hover:shadow-[0_8px_25px_rgba(110,90,160,0.1)] focus-visible:ring-4 focus-visible:ring-ring/30',
              isSelected ? 'border-ring shadow-[0_8px_25px_rgba(110,90,160,0.1)]' : 'border-border',
            )}
          >
            <span
              className={cn(
                'grid size-11 shrink-0 place-items-center rounded-full transition-colors',
                isSelected ? 'bg-primary text-primary-foreground' : 'bg-accent text-accent-foreground',
              )}
            >
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <span>
              <strong className="block font-semibold">{optionLabel}</strong>
              {description && <span className="text-sm text-muted-foreground">{description}</span>}
            </span>
          </button>
        )
      })}
    </div>
  )
}
