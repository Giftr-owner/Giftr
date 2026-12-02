import { RotateCcw } from 'lucide-react'
import { demoGiftSets } from '@/lib/giftr-data'
import { pill } from './pill'
import type { GiftAnswers } from './gift-finder'

export function GiftResults({ answers, onRestart }: { answers: GiftAnswers; onRestart: () => void }) {
  const person = answers.name.trim() || 'them'
  const summary = [answers.occasion, answers.vibe.toLowerCase(), answers.budget].filter(Boolean).join(' · ')

  return (
    <div className="mx-auto max-w-6xl px-5 pb-20 pt-6">
      <header className="py-11 text-center">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Giftr has been thinking</p>
        <h1 className="mt-3 text-balance font-serif text-4xl font-bold md:text-5xl">Your gifts for {person}.</h1>
        <p className="mx-auto mt-3 max-w-2xl leading-relaxed text-muted-foreground">
          {summary} · {"tailored around what you've told us."}
        </p>
      </header>

      {demoGiftSets.map((set) => (
        <section key={set.title} aria-labelledby={`set-${set.title}`} className="mt-10">
          <div className="flex items-center gap-3">
            <set.icon className="size-6 text-primary" aria-hidden="true" />
            <h2 id={`set-${set.title}`} className="font-serif text-3xl font-bold">
              {set.title}
            </h2>
          </div>
          <p className="mb-5 mt-1 text-muted-foreground">{set.description}</p>
          <div className="grid gap-4 md:grid-cols-3">
            {set.ideas.map((idea, i) => (
              <article
                key={idea.title}
                className="flex flex-col rounded-3xl border border-border bg-card p-5 shadow-[0_18px_50px_rgba(48,42,72,0.08)]"
              >
                <div className="grid h-36 place-items-center rounded-2xl bg-gradient-to-br from-[#eee8fb] to-[#fff2ef] text-primary">
                  <idea.icon className="size-12" strokeWidth={1.5} aria-hidden="true" />
                </div>
                <span className="mt-4 self-start rounded-full bg-accent px-2.5 py-1.5 text-[11px] font-bold text-accent-foreground">
                  {i === 0 ? 'Strong match' : 'Personalised idea'}
                </span>
                <h3 className="mb-1 mt-3 text-pretty font-serif text-xl font-bold">{idea.title}</h3>
                <p className="font-bold">{answers.budget || 'Within your budget'}</p>
                <p className="my-2.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                  <strong className="text-foreground">Why Giftr chose it:</strong> {idea.why}
                </p>
                <button type="button" disabled className={pill({ className: 'mt-2 w-full' })}>
                  Retailer links coming soon
                </button>
              </article>
            ))}
          </div>
        </section>
      ))}

      <div className="mt-14 text-center">
        <button type="button" onClick={onRestart} className={pill()}>
          <RotateCcw className="size-4" aria-hidden="true" />
          Start again
        </button>
      </div>
    </div>
  )
}
