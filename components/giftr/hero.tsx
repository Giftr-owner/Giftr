import Link from 'next/link'
import { ArrowRight, Heart, ShieldCheck, Sparkles } from 'lucide-react'
import { Logo } from './logo'
import { pill } from './pill'
import { BrandDots } from './brand-dots'

const trust = [
  { icon: ShieldCheck, label: 'Your privacy matters' },
  { icon: Sparkles, label: 'AI-powered recommendations' },
  { icon: Heart, label: 'Thoughtful gifts for every relationship' },
]

export function Hero() {
  return (
    <section className="mx-auto max-w-5xl px-5 pb-12 pt-16 text-center md:pt-24">
      <h1 className="sr-only">Giftr</h1>
      <div className="flex justify-center">
        <Logo size="lg" />
      </div>
      <BrandDots className="my-7" />
      <p className="mx-auto max-w-3xl text-pretty font-serif text-xl leading-relaxed text-secondary-foreground md:text-[27px]">
        {"Tell Giftr who you're buying for, what you're celebrating, and what they're into. "}
        <em className="text-primary">{"We'll do the thinking."}</em>
      </p>
      <div className="mb-10 mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
        <Link href="/find" className={pill({ variant: 'primary', size: 'lg' })}>
          <Sparkles className="size-4" aria-hidden="true" />
          Find the perfect gift
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
        <a href="#how" className={pill({ size: 'lg' })}>
          See how it works
        </a>
      </div>
      <ul className="mx-auto flex max-w-3xl flex-col items-center justify-center gap-4 md:flex-row md:gap-0">
        {trust.map(({ icon: Icon, label }) => (
          <li
            key={label}
            className="flex items-center gap-2.5 px-6 text-left text-sm text-muted-foreground md:border-r md:border-border md:last:border-0"
          >
            <Icon className="size-5 text-primary" aria-hidden="true" />
            {label}
          </li>
        ))}
      </ul>
    </section>
  )
}
