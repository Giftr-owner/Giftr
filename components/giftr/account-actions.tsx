'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import type { AuthError, Session } from '@supabase/supabase-js'
import { X } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { pill } from './pill'

type Kind = 'login' | 'signup'

function authError(error: AuthError, kind: Kind) {
  const code = error.code ?? ''
  if (code === 'email_not_confirmed') return 'Please confirm your email before logging in.'
  if (code === 'weak_password' || code === 'validation_failed') return 'Please choose a stronger password and check your email address.'
  if (error.status === 429 || code.includes('rate_limit')) return 'Too many attempts. Please wait a little while and try again.'
  if (code === 'email_address_not_authorized') return 'This email address cannot receive confirmation emails with the current email settings.'
  if (code === 'email_address_invalid') return 'Please enter a valid email address.'
  if (code === 'invalid_credentials' || code === 'user_already_exists' || code === 'email_exists') {
    return kind === 'login' ? 'Invalid email or password.' : 'Unable to create an account with those details. Try logging in instead.'
  }
  return 'Something went wrong. Please try again later.'
}

export function AccountActions({ showLogin = true }: { showLogin?: boolean }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [kind, setKind] = useState<Kind>('signup')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [session, setSession] = useState<Session | null>(null)
  const [ready, setReady] = useState(false)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [isError, setIsError] = useState(false)
  const [status, setStatus] = useState('')

  useEffect(() => {
    const supabase = createClient()
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession)
      setReady(true)
    })

    const url = new URL(window.location.href)
    if (url.searchParams.get('auth_error') === 'confirmation') {
      setKind('login')
      setMessage('This confirmation link could not be completed. Please try logging in or request a new link.')
      setIsError(true)
      url.searchParams.delete('auth_error')
      window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`)
      dialogRef.current?.showModal()
    }

    return () => subscription.unsubscribe()
  }, [])

  function open(next: Kind) {
    setKind(next)
    setEmail('')
    setPassword('')
    setMessage('')
    setIsError(false)
    if (!dialogRef.current?.open) dialogRef.current?.showModal()
  }

  function switchKind() {
    setKind(kind === 'login' ? 'signup' : 'login')
    setPassword('')
    setMessage('')
    setIsError(false)
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy) return
    setBusy(true)
    setMessage('')
    setIsError(false)

    try {
      const supabase = createClient()
      const result = kind === 'login'
        ? await supabase.auth.signInWithPassword({ email: email.trim(), password })
        : await supabase.auth.signUp({
            email: email.trim(),
            password,
            options: {
              emailRedirectTo: (process.env.NODE_ENV === 'development' && process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL) || `${window.location.origin}/auth/callback`,
            },
          })

      if (result.error) {
        setMessage(authError(result.error, kind))
        setIsError(true)
      } else if (result.data.session) {
        setSession(result.data.session)
        setPassword('')
        dialogRef.current?.close()
      } else {
        setPassword('')
        setMessage('If this address can be registered, check your email for a confirmation link, then log in.')
      }
    } catch {
      setMessage('Unable to connect. Please check your connection and try again.')
      setIsError(true)
    } finally {
      setBusy(false)
    }
  }

  async function logout() {
    if (busy) return
    setBusy(true)
    setStatus('')
    try {
      const { error } = await createClient().auth.signOut()
      if (error) throw error
      setSession(null)
    } catch {
      setStatus('Could not log out. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <div className="flex items-center gap-2.5">
        {ready && session ? (
          <>
            <span className="hidden max-w-48 truncate text-sm text-muted-foreground sm:block" title={session.user.email}>
              Signed in as {session.user.email || 'your account'}
            </span>
            <button type="button" className={pill({ size: 'sm' })} disabled={busy} onClick={logout}>
              {busy ? 'Logging out…' : 'Log Out'}
            </button>
          </>
        ) : (
          <>
            {showLogin && (
              <button type="button" className={pill({ size: 'sm' })} onClick={() => open('login')}>
                Log In
              </button>
            )}
            <button type="button" className={pill({ variant: 'primary', size: 'sm' })} onClick={() => open('signup')}>
              Create Account
            </button>
          </>
        )}
        {status && <span role="alert" className="text-sm text-destructive">{status}</span>}
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="account-dialog-title"
        aria-describedby="account-dialog-description"
        className="m-auto w-[min(92vw,440px)] rounded-3xl border border-border bg-card p-0 text-foreground shadow-2xl backdrop:bg-foreground/30 backdrop:backdrop-blur-sm"
        onCancel={(event) => { if (busy) event.preventDefault() }}
        onClick={(event) => { if (!busy && event.target === dialogRef.current) dialogRef.current?.close() }}
      >
        <div className="relative p-7">
          <button
            type="button"
            aria-label="Close"
            disabled={busy}
            onClick={() => dialogRef.current?.close()}
            className="absolute right-4 top-4 rounded-full p-1.5 text-muted-foreground hover:bg-muted disabled:opacity-50"
          >
            <X className="size-4" />
          </button>
          <h2 id="account-dialog-title" className="font-serif text-2xl font-bold">
            {kind === 'login' ? 'Log In' : 'Create Account'}
          </h2>
          <p id="account-dialog-description" className="mt-3 leading-relaxed text-muted-foreground">
            {kind === 'login' ? 'Welcome back to Giftr.' : 'Make thoughtful gifting a little easier.'}
          </p>
          <form onSubmit={submit} className="mt-6 flex flex-col gap-4">
            <label className="flex flex-col gap-1.5 text-sm font-semibold" htmlFor="account-email">
              Email
              <input id="account-email" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} disabled={busy} className="w-full rounded-xl border border-input bg-background px-4 py-3 font-normal outline-none focus-visible:ring-2 focus-visible:ring-ring" />
            </label>
            <label className="flex flex-col gap-1.5 text-sm font-semibold" htmlFor="account-password">
              Password
              <input id="account-password" type="password" autoComplete={kind === 'login' ? 'current-password' : 'new-password'} required minLength={kind === 'signup' ? 6 : undefined} value={password} onChange={(event) => setPassword(event.target.value)} disabled={busy} className="w-full rounded-xl border border-input bg-background px-4 py-3 font-normal outline-none focus-visible:ring-2 focus-visible:ring-ring" />
            </label>
            {message && <p role={isError ? 'alert' : 'status'} className={isError ? 'text-sm text-destructive' : 'text-sm text-secondary-foreground'}>{message}</p>}
            <button type="submit" disabled={busy} className={pill({ variant: 'primary', className: 'w-full' })}>
              {busy ? (kind === 'login' ? 'Logging in…' : 'Creating account…') : (kind === 'login' ? 'Log In' : 'Create Account')}
            </button>
          </form>
          <p className="mt-5 text-center text-sm text-muted-foreground">
            {kind === 'login' ? 'New to Giftr? ' : 'Already have an account? '}
            <button type="button" disabled={busy} onClick={switchKind} className="font-semibold text-accent-foreground underline underline-offset-4 disabled:opacity-50">
              {kind === 'login' ? 'Create Account' : 'Log In'}
            </button>
          </p>
        </div>
      </dialog>
    </>
  )
}
