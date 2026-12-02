import Link from 'next/link'
import { relationships, occasions } from '@/lib/giftr-data'

const steps = [
  {
    title: 'Tell us about them',
    body: 'Choose the relationship, occasion, date, budget and the things they love.',
  },
  {
    title: 'Giftr connects the dots',
    body: 'Giftr considers the context instead of treating every gift search the same.',
  },
  {
    title: 'Get thoughtful ideas',
    body: 'See four curated sections, each with a clear explanation of why the gift fits.',
  },
]

function SectionHeading({ id, title, sub }: { id: string; title: string; sub: string }) {
  return (
    <>
      <h2 id={id} className="text-balance text-center font-serif text-3xl font-bold md:text-4xl">
        {title}
      </h2>
      <p className="mx-auto mb-10 mt-3.5 max-w-2xl text-pretty text-center leading-relaxed text-muted-foreground">
        {sub}
      </p>
    </>
  )
}

export function HowItWorks() {
  return (
    <section id="how" aria-labelledby="how-title" className="scroll-mt-20 px-[6vw] py-16">
      <SectionHeading
        id="how-title"
        title="How Giftr thinks"
        sub="The relationship, occasion, timing, budget and personality all change what makes a gift feel right."
      />
      <ol className="mx-auto grid max-w-5xl gap-5 md:grid-cols-3">
        {steps.map((step, i) => (
          <li
            key={step.title}
            className="rounded-3xl border border-border bg-card p-7 shadow-[0_18px_50px_rgba(48,42,72,0.08)]"
          >
            <span className="grid size-9 place-items-center rounded-full bg-accent font-serif font-bold text-accent-foreground">
              {i + 1}
            </span>
            <h3 className="mb-2 mt-4 font-serif text-2xl font-bold">{step.title}</h3>
            <p className="leading-relaxed text-muted-foreground">{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

export function GiftIdeas() {
  return (
    <section id="ideas" aria-labelledby="ideas-title" className="scroll-mt-20 px-[6vw] py-16">
      <SectionHeading
        id="ideas-title"
        title="Gift ideas, without the guesswork"
        sub="From first dates to family birthdays and colleague thank-yous, Giftr adapts to the person and the moment."
      />
      <div className="mx-auto flex max-w-3xl flex-wrap justify-center gap-2.5">
        {[...relationships.slice(0, 6), ...occasions.slice(0, 6)].map(({ label, icon: Icon }) => (
          <Link
            key={label}
            href="/find"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2.5 text-sm text-secondary-foreground transition hover:border-ring hover:text-primary"
          >
            <Icon className="size-4 text-primary" aria-hidden="true" />
            {label}
          </Link>
        ))}
      </div>
    </section>
  )
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-20 px-[6vw] py-16">
      <SectionHeading
        id="about-title"
        title="Personal. Smart. Thoughtful."
        sub="Giftr is built around one simple idea: the best gift isn't necessarily the most expensive one. It's the one that feels like you actually know them."
      />
    </section>
  )
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border px-[6vw] py-8 text-center text-sm text-muted-foreground">
      {'© 2026 Giftr · Personal. Smart. Thoughtful.'}
    </footer>
  )
}
