import { createServerClient, type CookieOptions } from '@supabase/ssr'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'
import { getPostAuthRedirect } from '@/lib/post-auth'

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  // si el parámetro "next" está presente, lo usamos como redirección tras el login
  const next = searchParams.get('next') ?? '/'

  if (code) {
    const cookieStore = await cookies()
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          get(name: string) {
            return cookieStore.get(name)?.value
          },
          set(name: string, value: string, options: CookieOptions) {
            cookieStore.set({ name, value, ...options })
          },
          remove(name: string, options: CookieOptions) {
            cookieStore.delete({ name, ...options })
          },
        },
      }
    )

    try {
      const { data, error } = await supabase.auth.exchangeCodeForSession(code)
      
      if (error) {
        console.error('Supabase Auth Error:', error.message)
        return NextResponse.redirect(`${origin}/auth/login?error=${encodeURIComponent(error.message)}`)
      }

      if (data?.user) {
        const redirectPath = getPostAuthRedirect(data.user.user_metadata)
        // Si hay un path "next" específico, lo priorizamos si no es un usuario nuevo
        const finalPath = (next !== '/' && !data.user.user_metadata?.is_new_user) ? next : redirectPath
        return NextResponse.redirect(`${origin}${finalPath}`)
      }
    } catch (err) {
      console.error('Callback Unexpected Error:', err)
      return NextResponse.redirect(`${origin}/auth/login?error=unexpected-callback-error`)
    }
  }

  // Si no hay código o algo falló, volvemos al login con error
  return NextResponse.redirect(`${origin}/auth/login?error=no-auth-code`)
}
