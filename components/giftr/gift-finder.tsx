'use client'

import { useState, type ReactNode } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { budgets, occasions, relationships, romanticRelationships, vibes } from '@/lib/giftr-data'
import { Logo } from './logo'
import { OptionGrid } from './option-grid'
import { GiftResults } from './gift-results'
import { pill } from './pill'

export type GiftAnswers = {
  relationship: string
  vibe: string
  occasion: string
  date: string
  budget: string
  name: string
  interests: string
  avoid: string
}

type StepId = 'relationship' | 'vibe' | 'occasion' | 'when' | 'details'

const emptyAnswers: GiftAnswers = {
  relationship: '',
  vibe: '',
  occasion: '',
  date: '',
  budget: '',
  name: '',
  interests: '',
  avoid: '',
}

const fieldClass =
  'w-full rounded-2xl border border-border bg-card px-4 py-3.5 text-foreground outline-none placeholder:text-muted-foreground/70 focus:border-ring focus:ring-4 focus:ring-ring/15'

export function GiftFinder() {
  const [answers, setAnswers] = useState<GiftAnswers>(emptyAnswers)
  const [stepIndex, setStepIndex] = useState(0)
  const [showResults, setShowResults] = useState(false)
  const [error, setError] = useState('')

  const isRomantic = romanticRelationships.has(answers.relationship)
  const steps: StepId[] = ['relationship', ...(isRomantic ? (['vibe'] as const) : []), 'occasion', 'when', 'details']
  const step = steps[stepIndex]
  const progress = showResults ? 100 : (stepIndex / steps.length) * 100

  function update(patch: Partial<GiftAnswers>) {
    setAnswers((prev) => ({ ...prev, ...patch }))
  }

  function goTo(index: number) {
    setError('')
    setStepIndex(index)
    window.scrollTo({ top: 0 })
  }

  function next() {
    if (step === 'when' && (!answers.date || !answers.budget)) {
      setError('Please choose a date and budget first.')
      return
    }
    if (step === 'details') {
      setShowResults(true)
      window.scrollTo({ top: 0 })
      return
    }
    goTo(stepIndex + 1)
  }

  function restart() {
    setAnswers(emptyAnswers)
    setShowResults(false)
    goTo(0)
  }

  function pickRelationship(value: string) {
    update({ relationship: value, vibe: '' })
    goTo(1)
  }

  return (
    <div className="min-h-screen">
      <header className="flex items-center justify-between px-[6vw] py-6">
        <Logo />
        <Link href="/" className={pill({ size: 'sm' })}>
          Exit
        </Link>
      </header>
      <div
        role="progressbar"
        aria-label="Progress"
        aria-valuenow={Math.round(progress)}
        aria-valuemin={0}
        aria-valuemax={100}
        className="h-1.5 bg-[#ebe7df]"
      >
        <div
          className="h-full bg-gradient-to-r from-[#9a84d4] to-[#d7aeca] transition-[width] duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      {showResults ? (
        <GiftResults answers={answers} onRestart={restart} />
      ) : (
        <main className="mx-auto mb-24 mt-11 max-w-3xl px-5">
          <p className="text-center text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Step {stepIndex + 1} of {steps.length}
          </p>

          {step === 'relationship' && (
            <StepIntro
              title="Who are you buying for?"
              sub="The relationship helps Giftr understand what kind of gift will feel right."
            >
              <OptionGrid
                label="Relationship"
                options={relationships}
                selected={answers.relationship}
                onSelect={pickRelationship}
              />
            </StepIntro>
          )}

          {step === 'vibe' && (
            <StepIntro
              title="What's the vibe?"
              sub="We'll keep recommendations appropriate to the relationship and the moment."
            >
              <OptionGrid
                label="Vibe"
                options={vibes}
                selected={answers.vibe}
                onSelect={(vibe) => {
                  update({ vibe })
                  goTo(stepIndex + 1)
                }}
              />
            </StepIntro>
          )}

          {step === 'occasion' && (
            <StepIntro
              title="What's the occasion?"
              sub="A first date, for example, calls for a very different kind of gift than a birthday."
            >
              <OptionGrid
                label="Occasion"
                options={occasions}
                selected={answers.occasion}
                onSelect={(occasion) => {
                  update({ occasion })
                  goTo(stepIndex + 1)
                }}
              />
            </StepIntro>
          )}

          {step === 'when' && (
            <StepIntro title="When are you giving it?" sub="This can help Giftr think about timing and, later, delivery.">
              <div className="mb-5">
                <label htmlFor="gift-date" className="mb-2 block font-semibold">
                  Gift date
                </label>
                <input
                  id="gift-date"
                  type="date"
                  value={answers.date}
                  onChange={(e) => update({ date: e.target.value })}
                  className={fieldClass}
                />
              </div>
              <fieldset>
                <legend className="mb-2 block font-semibold">Budget</legend>
                <div className="flex flex-wrap gap-2.5">
                  {budgets.map((budget) => (
                    <button
                      key={budget}
                      type="button"
                      aria-pressed={answers.budget === budget}
                      onClick={() => update({ budget })}
                      className={cn(
                        'rounded-full border px-4 py-3 transition outline-none focus-visible:ring-4 focus-visible:ring-ring/30',
                        answers.budget === budget ? 'border-primary bg-accent' : 'border-border bg-card hover:border-ring',
                      )}
                    >
                      {budget}
                    </button>
                  ))}
                </div>
              </fieldset>
              {error && (
                <p role="alert" className="mt-4 text-sm font-medium text-destructive">
                  {error}
                </p>
              )}
            </StepIntro>
          )}

          {step === 'details' && (
            <StepIntro title="Tell us about them" sub="The more useful the clues, the more personal Giftr can be.">
              <div className="flex flex-col gap-5">
                <div>
                  <label htmlFor="gift-name" className="mb-2 block font-semibold">
                    Their name (optional)
                  </label>
                  <input
                    id="gift-name"
                    placeholder="e.g. Maya"
                    value={answers.name}
                    onChange={(e) => update({ name: e.target.value })}
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label htmlFor="gift-interests" className="mb-2 block font-semibold">
                    What are they into?
                  </label>
                  <textarea
                    id="gift-interests"
                    rows={5}
                    placeholder="Books, football, skincare, gaming, dogs, music, art..."
                    value={answers.interests}
                    onChange={(e) => update({ interests: e.target.value })}
                    className={cn(fieldClass, 'resize-y')}
                  />
                </div>
                <div>
                  <label htmlFor="gift-avoid" className="mb-2 block font-semibold">
                    Anything they dislike or already own?
                  </label>
                  <textarea
                    id="gift-avoid"
                    rows={4}
                    placeholder="Optional — this helps Giftr avoid bad matches."
                    value={answers.avoid}
                    onChange={(e) => update({ avoid: e.target.value })}
                    className={cn(fieldClass, 'resize-y')}
                  />
                </div>
              </div>
            </StepIntro>
          )}

          <div className="mt-8 flex justify-between gap-3">
            {stepIndex > 0 ? (
              <button type="button" onClick={() => goTo(stepIndex - 1)} className={pill()}>
                <ArrowLeft className="size-4" aria-hidden="true" />
                Back
              </button>
            ) : (
              <span />
            )}
            {(step === 'when' || step === 'details') && (
              <button type="button" onClick={next} className={pill({ variant: 'primary' })}>
                {step === 'details' ? 'Find their gifts' : 'Continue'}
                <ArrowRight className="size-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </main>
      )}
    </div>
  )
}

function StepIntro({ title, sub, children }: { title: string; sub: string; children: ReactNode }) {
  return (
    <section aria-labelledby="step-title">
      <h1 id="step-title" className="mt-3 text-balance text-center font-serif text-4xl font-bold md:text-5xl">
        {title}
      </h1>
      <p className="mb-9 mt-3 text-pretty text-center text-muted-foreground">{sub}</p>
      {children}
    </section>
  )
}
