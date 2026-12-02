import { cva, type VariantProps } from 'class-variance-authority'

export const pill = cva(
  'inline-flex items-center justify-center gap-2 rounded-full border font-semibold transition-all outline-none hover:-translate-y-px focus-visible:ring-4 focus-visible:ring-ring/30 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary:
          'border-transparent bg-gradient-to-br from-[#8d77cd] to-[#a995dc] text-primary-foreground shadow-[0_8px_22px_rgba(141,119,205,0.22)]',
        outline: 'border-[#a79bd0] bg-transparent text-secondary-foreground hover:bg-accent',
      },
      size: {
        sm: 'px-4 py-2.5 text-sm',
        md: 'px-5 py-3 text-sm',
        lg: 'px-7 py-4 text-base',
      },
    },
    defaultVariants: { variant: 'outline', size: 'md' },
  },
)

export type PillProps = VariantProps<typeof pill>
