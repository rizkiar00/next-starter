import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { api } from '../lib/api'
import { clearToken } from '../lib/auth-token'
import { LayoutDashboard, LogOut, Database, ShieldCheck } from 'lucide-react'

type MeResponse = {
  id?: number
  full_name?: string
  username?: string
  email?: string
}

export function DashboardPage() {
  const navigate = useNavigate()
  const [user, setUser] = useState<MeResponse | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadMe() {
      try {
        const response = await api.get('/auth/me')
        setUser(response.data?.data || response.data)
      } catch {
        clearToken()
        navigate('/login')
      } finally {
        setLoading(false)
      }
    }

    loadMe()
  }, [navigate])

  async function handleLogout() {
    try {
      await api.post('/auth/logout')
    } catch {
      // ignore
    } finally {
      clearToken()
      navigate('/login')
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="flex min-h-screen flex-col lg:flex-row">
        <aside className="w-full border-b border-slate-800 bg-slate-900/90 p-5 lg:w-72 lg:border-b-0 lg:border-r">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-cyan-500/20 p-2 text-cyan-400">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="font-semibold">Rizki Starter</p>
              <p className="text-sm text-slate-400">Console</p>
            </div>
          </div>

          <nav className="mt-8 space-y-2">
            <Link to="/dashboard" className="flex items-center gap-3 rounded-lg bg-slate-800/70 px-3 py-2 text-sm text-slate-200">
              <LayoutDashboard className="h-4 w-4" />
              Dashboard
            </Link>
            <Link to="/test-db" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-400 hover:bg-slate-800 hover:text-white">
              <Database className="h-4 w-4" />
              Test DB
            </Link>
          </nav>
        </aside>

        <main className="flex-1 p-6 lg:p-8">
          <header className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
            <div>
              <p className="text-sm text-slate-400">Private area</p>
              <h1 className="text-2xl font-semibold">Dashboard</h1>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-sm text-slate-400">Signed in as</p>
                <p className="font-medium">{loading ? 'Loading...' : user?.username || 'User'}</p>
              </div>
              <button onClick={handleLogout} className="rounded-lg border border-slate-700 px-3 py-2 text-sm text-slate-300 hover:bg-slate-800">
                <span className="mr-2 inline-flex items-center gap-2">
                  <LogOut className="h-4 w-4" />
                  Logout
                </span>
              </button>
            </div>
          </header>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
              <p className="text-sm text-slate-400">Current user</p>
              <h2 className="mt-2 text-xl font-semibold">{user?.full_name || 'Authenticated user'}</h2>
              <p className="mt-2 text-sm text-slate-400">{user?.email || 'Email unavailable'}</p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
              <p className="text-sm text-slate-400">Next step</p>
              <h2 className="mt-2 text-xl font-semibold">Test DB CRUD</h2>
              <p className="mt-2 text-sm text-slate-400">Manage records and verify your backend endpoints from the console.</p>
              <Link to="/test-db" className="mt-4 inline-flex rounded-lg bg-cyan-500 px-4 py-2 text-sm font-medium text-slate-950 hover:bg-cyan-400">
                Open Test DB
              </Link>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
