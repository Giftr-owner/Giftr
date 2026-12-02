import { LockKeyhole } from 'lucide-react'

export function PrivacyNote() {
  return (
    <aside className="mx-5 mb-16 flex max-w-4xl flex-col items-start gap-5 rounded-[28px] border border-[#e5e0ef] bg-muted px-7 py-6 sm:flex-row sm:items-center md:mx-auto">
      <span className="grid size-12 shrink-0 place-items-center rounded-full bg-card text-primary">
        <LockKeyhole className="size-5" aria-hidden="true" />
      </span>
      <div>
        <h2 className="text-xs font-semibold tracking-[0.25em]">PRIVACY IS A BIG DEAL</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {
            "Giftr is designed around consent and transparency. We only use information you choose to provide or explicitly connect. Your information isn't sold, and social profiles are never accessed without permission."
          }
        </p>
      </div>
    </aside>
  )
}
