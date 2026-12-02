import { createClient } from '@/lib/supabase/server'
import { NextResponse, type NextRequest } from 'next/server'

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get('code')

  if (code) {
    try {
      const supabase = await createClient()
      const { error } = await supabase.auth.exchangeCodeForSession(code)
      if (!error) return NextResponse.redirect(new URL('/', request.url))
    } catch {
      // An expired or invalid link should lead back to the login dialog.
    }
  }

  return NextResponse.redirect(new URL('/?auth_error=confirmation', request.url))
}
