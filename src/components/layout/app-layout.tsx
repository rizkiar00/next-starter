'use client'

import { LogIn, LogOut, ShieldCheck, UserPlus, UserRound } from 'lucide-react'
import Link from 'next/link'
import { useState, type ReactNode } from 'react'
import { logout } from '../../features/auth/api'
import { authKeys, useCurrentUser } from '../../features/auth/hooks'
import { queryClient } from '../../lib/query-client'
import { useToast } from '../ui/toast'

// Public shell: guests and signed-in users see the same pages. Sign-in and
// registration live on their own pages.
export function AppLayout({ children }: { children: ReactNode }) {
  const { data: user, isLoading } = useCurrentUser()
  const [loggingOut, setLoggingOut] = useState(false)
  const { showToast } = useToast()

  async function handleLogout() {
    setLoggingOut(true)
    try {
      await logout()
    } catch {
      /* the server clears the cookie; if it is unreachable the cookie still expires on its own */
    }
    queryClient.setQueryData(authKeys.me, null)
    await queryClient.invalidateQueries()
    setLoggingOut(false)
    showToast('You have been signed out.')
  }

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4 sm:px-6">
          <Link href="/dashboard" className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-cyan-600 text-white">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <span className="hidden sm:block">
              <span className="block font-semibold text-slate-900">Rizki Starter</span>
              <span className="block text-xs text-slate-500">Go API + Next.js console</span>
            </span>
          </Link>
          <nav className="ml-auto flex items-center gap-2">
            <Link
              href="/profile"
              className="hidden px-2 text-sm font-medium text-slate-600 hover:text-slate-900 md:block"
            >
              Developer
            </Link>
            {isLoading ? null : user ? (
              <>
                <span className="hidden items-center gap-2 rounded-full bg-slate-100 px-3 py-1.5 text-sm text-slate-700 sm:inline-flex">
                  <UserRound className="h-4 w-4 text-slate-500" />
                  {user.username}
                </span>
                <button className="btn-secondary" onClick={handleLogout} disabled={loggingOut}>
                  <LogOut className="h-4 w-4" />
                  {loggingOut ? 'Signing out…' : 'Sign out'}
                </button>
              </>
            ) : (
              <>
                <Link href="/login?next=/dashboard" className="btn-secondary">
                  <LogIn className="h-4 w-4" />
                  Sign in
                </Link>
                <Link href="/register" className="btn-primary">
                  <UserPlus className="h-4 w-4" />
                  <span className="hidden sm:inline">Create account</span>
                  <span className="sm:hidden">Sign up</span>
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">{children}</main>
      <footer className="border-t border-slate-200 py-8 text-center text-sm text-slate-500">
        Built by{' '}
        <Link href="/profile" className="link">
          Rizki Achmad Riyanto
        </Link>
      </footer>
    </div>
  )
}
