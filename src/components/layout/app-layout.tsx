import { Database, LayoutDashboard, LogOut, Menu, ShieldCheck, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { logout } from '../../features/auth/api'
import { useCurrentUser } from '../../features/auth/hooks'
import { clearToken } from '../../lib/auth-token'
import { queryClient } from '../../lib/query-client'
import { useToast } from '../ui/toast'

const navigation = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/test-db', label: 'Test DB', icon: Database },
]

export function AppLayout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [loggingOut, setLoggingOut] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const { showToast } = useToast()
  const { data: user, isLoading, isError } = useCurrentUser()

  useEffect(() => {
    const handleUnauthorized = () => {
      queryClient.clear()
      navigate('/login', { replace: true })
    }
    window.addEventListener('auth:unauthorized', handleUnauthorized)
    return () => window.removeEventListener('auth:unauthorized', handleUnauthorized)
  }, [navigate])

  if (isError) {
    clearToken()
    return <NavigateToLogin />
  }

  async function handleLogout() {
    setLoggingOut(true)
    try {
      await logout()
    } catch {
      /* local logout must still succeed */
    }
    clearToken()
    queryClient.clear()
    showToast('You have been signed out.')
    navigate('/login', { replace: true })
  }

  const title = location.pathname === '/test-db' ? 'Test DB' : 'Dashboard'
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[260px_1fr]">
      {menuOpen ? (
        <button
          className="fixed inset-0 z-30 bg-slate-900/35 lg:hidden"
          onClick={() => setMenuOpen(false)}
          aria-label="Close navigation overlay"
        />
      ) : null}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[260px] flex-col border-r border-slate-200 bg-white p-4 shadow-xl shadow-slate-200/60 transition-transform lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 lg:shadow-none ${menuOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="flex h-14 items-center gap-3 px-2">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-cyan-600 text-white">
            <ShieldCheck className="h-5 w-5" />
          </span>
          <div>
            <p className="font-semibold text-slate-900">Rizki Starter</p>
            <p className="text-xs text-slate-500">API Console</p>
          </div>
          <button
            className="ml-auto text-slate-400 lg:hidden"
            onClick={() => setMenuOpen(false)}
            aria-label="Close navigation"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav className="mt-7 space-y-1">
          {navigation.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${isActive ? 'bg-cyan-50 text-cyan-700' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}`
              }
            >
              <Icon className="h-4 w-4" />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="mt-auto border-t border-slate-200 pt-4">
          <div className="mb-3 px-2">
            <p className="truncate text-sm font-medium text-slate-800">
              {isLoading ? 'Loading account…' : user?.full_name || user?.username}
            </p>
            <p className="truncate text-xs text-slate-500">{user?.email || user?.role}</p>
          </div>
          <button className="btn-secondary w-full" onClick={handleLogout} disabled={loggingOut}>
            <LogOut className="h-4 w-4" />
            {loggingOut ? 'Signing out…' : 'Sign out'}
          </button>
        </div>
      </aside>
      <div className="min-w-0">
        <header className="sticky top-0 z-20 flex h-16 items-center border-b border-slate-200 bg-white/85 px-4 backdrop-blur lg:px-8">
          <button
            className="mr-3 text-slate-400 lg:hidden"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-slate-500">Console</p>
            <h1 className="font-semibold text-slate-900">{title}</h1>
          </div>
          <span className="ml-auto rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
            API connected
          </span>
        </header>
        <main className="mx-auto max-w-7xl p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

function NavigateToLogin() {
  const navigate = useNavigate()
  useEffect(() => {
    navigate('/login', { replace: true })
  }, [navigate])
  return (
    <div className="grid min-h-screen place-items-center text-sm text-slate-400">
      Session expired. Redirecting…
    </div>
  )
}
