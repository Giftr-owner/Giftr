import { createBrowserClient } from '@supabase/ssr'

const url = import.meta.env.NEXT_PUBLIC_SUPABASE_URL
const key = import.meta.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
const supabase = url && key ? createBrowserClient(url, key, {
  cookieOptions: { secure: location.protocol === 'https:' },
  auth: { detectSessionInUrl: false },
}) : null

const dialog = document.querySelector('#auth-dialog')
const form = document.querySelector('#auth-form')
const email = document.querySelector('#auth-email')
const password = document.querySelector('#auth-password')
const message = document.querySelector('#auth-message')
const submit = document.querySelector('#auth-submit')
const switchButton = document.querySelector('#auth-switch')
const loginButton = document.querySelector('#login-button')
const signupButton = document.querySelector('#signup-button')
const logoutButton = document.querySelector('#logout-button')
const heroSignup = document.querySelector('#hero-signup')
const status = document.querySelector('#auth-status')
let mode = 'login'
let busy = false

function setMessage(text = '', isError = false) {
  message.textContent = text
  message.classList.toggle('error', isError)
}

function setBusy(value) {
  busy = value
  submit.disabled = value
  switchButton.disabled = value
  submit.textContent = value ? (mode === 'login' ? 'Logging in…' : 'Creating account…') : (mode === 'login' ? 'Log In' : 'Create Account')
}

function setMode(nextMode) {
  mode = nextMode
  const isLogin = mode === 'login'
  document.querySelector('#auth-title').textContent = isLogin ? 'Log In' : 'Create Account'
  document.querySelector('#auth-description').textContent = isLogin ? 'Welcome back to Giftr.' : 'Make thoughtful gifting a little easier.'
  document.querySelector('#auth-switch-label').textContent = isLogin ? 'New to Giftr?' : 'Already have an account?'
  switchButton.textContent = isLogin ? 'Create Account' : 'Log In'
  password.autocomplete = isLogin ? 'current-password' : 'new-password'
  setMessage()
  setBusy(false)
}

function openAuth(nextMode) {
  form.reset()
  setMode(nextMode)
  if (!dialog.open) dialog.showModal()
  email.focus()
}

function updateSession(session) {
  const signedIn = Boolean(session?.user)
  status.textContent = signedIn ? `Signed in as ${session.user.email || 'your account'}` : ''
  status.title = status.textContent
  loginButton.classList.toggle('hidden', signedIn)
  signupButton.classList.toggle('hidden', signedIn)
  logoutButton.classList.toggle('hidden', !signedIn)
  heroSignup.classList.toggle('hidden', signedIn)
}

function authError(error, action) {
  const code = error?.code || ''
  if (code === 'email_not_confirmed') return 'Please confirm your email before logging in.'
  if (code === 'weak_password' || code === 'validation_failed') return 'Please choose a stronger password and check your email address.'
  if (error?.status === 429 || code.includes('rate_limit')) return 'Too many attempts. Please wait a little while and try again.'
  if (code === 'email_address_not_authorized') return 'This email address cannot receive confirmation emails with the current email settings.'
  if (code === 'email_address_invalid') return 'Please enter a valid email address.'
  if (code === 'invalid_credentials' || code === 'user_already_exists' || code === 'email_exists') return action === 'login' ? 'Invalid email or password.' : 'Unable to create an account with those details. Try logging in instead.'
  return 'Something went wrong. Please try again later.'
}

loginButton.addEventListener('click', () => openAuth('login'))
signupButton.addEventListener('click', () => openAuth('signup'))
heroSignup.addEventListener('click', () => openAuth('signup'))
document.querySelector('#auth-close').addEventListener('click', () => { if (!busy) dialog.close() })
dialog.addEventListener('cancel', event => { if (busy) event.preventDefault() })
switchButton.addEventListener('click', () => setMode(mode === 'login' ? 'signup' : 'login'))

form.addEventListener('submit', async event => {
  event.preventDefault()
  if (busy) return
  if (!supabase) {
    setMessage('Account access is not configured yet. Please try again later.', true)
    return
  }
  setMessage()
  setBusy(true)
  try {
    const result = mode === 'login'
      ? await supabase.auth.signInWithPassword({ email: email.value.trim(), password: password.value })
      : await supabase.auth.signUp({
          email: email.value.trim(),
          password: password.value,
          options: { emailRedirectTo: (import.meta.env.DEV && import.meta.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL) || `${location.origin}/auth/callback` },
        })
    if (result.error) setMessage(authError(result.error, mode), true)
    else if (result.data.session) {
      updateSession(result.data.session)
      dialog.close()
    } else {
      password.value = ''
      setMessage('If this address can be registered, check your email for a confirmation link, then log in.')
    }
  } catch {
    setMessage('Unable to connect. Please check your connection and try again.', true)
  } finally {
    setBusy(false)
  }
})

logoutButton.addEventListener('click', async () => {
  if (!supabase || logoutButton.disabled) return
  logoutButton.disabled = true
  logoutButton.textContent = 'Logging out…'
  try {
    const { error } = await supabase.auth.signOut()
    if (error) throw error
    updateSession(null)
  } catch {
    status.textContent = 'Could not log out. Please try again.'
  } finally {
    logoutButton.disabled = false
    logoutButton.textContent = 'Log Out'
  }
})

async function initialize() {
  if (!supabase) {
    updateSession(null)
    status.textContent = 'Account access unavailable'
    return
  }
  supabase.auth.onAuthStateChange((_event, session) => updateSession(session))
  if (location.pathname === '/auth/callback') {
    const params = new URLSearchParams(location.search)
    const code = params.get('code')
    let failed = !code
    if (code) {
      try {
        const { error } = await supabase.auth.exchangeCodeForSession(code)
        failed = Boolean(error)
      } catch { failed = true }
    }
    history.replaceState(null, '', '/')
    if (failed) {
      openAuth('login')
      setMessage('This confirmation link could not be completed. Please try logging in or request a new link.', true)
    }
  }
  try {
    const { data, error } = await supabase.auth.getSession()
    if (error) throw error
    updateSession(data.session)
  } catch {
    updateSession(null)
    status.textContent = 'Could not check session'
  }
}

initialize()
