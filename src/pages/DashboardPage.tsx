import { ArrowRight, Database, KeyRound, ShieldCheck, UserRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCurrentUser } from '../features/auth/hooks'

export function DashboardPage() {
  const { data: user } = useCurrentUser()
  return (
    <div className="space-y-6">
      <section>
        <p className="eyebrow">Overview</p>
        <h2 className="mt-1 text-3xl font-semibold tracking-tight text-slate-900">
          Good to see you, {user?.full_name?.split(' ')[0] || user?.username}.
        </h2>
        <p className="mt-2 max-w-2xl text-slate-600">
          Your authenticated console is ready to exercise the starter API.
        </p>
      </section>
      <div className="grid gap-4 md:grid-cols-3">
        <Stat icon={UserRound} label="Signed in as" value={user?.username || '—'} />
        <Stat icon={ShieldCheck} label="Current role" value={user?.role || '—'} />
        <Stat icon={KeyRound} label="Session" value="Authenticated" />
      </div>
      <section className="panel overflow-hidden">
        <div className="grid md:grid-cols-[1fr_280px]">
          <div className="p-6 sm:p-8">
            <span className="inline-flex rounded-lg bg-cyan-50 p-2 text-cyan-700">
              <Database className="h-5 w-5" />
            </span>
            <h3 className="mt-5 text-xl font-semibold text-slate-900">Test the database workflow</h3>
            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600">
              Create, update, sort, paginate, and delete Test DB records through the protected API endpoints.
            </p>
            <Link to="/test-db" className="btn-primary mt-6 w-fit">
              Open Test DB <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="border-t border-slate-200 bg-slate-50/70 p-6 md:border-l md:border-t-0">
            <p className="eyebrow">Current identity</p>
            <dl className="mt-4 space-y-4 text-sm">
              <Info label="User ID" value={user?.user_id} mono />
              <Info label="Email" value={user?.email} />
              <Info label="Role" value={user?.role} />
            </dl>
          </div>
        </div>
      </section>
    </div>
  )
}
function Stat({ icon: Icon, label, value }: { icon: typeof UserRound; label: string; value: string }) {
  return (
    <div className="panel p-5">
      <div className="flex items-center gap-3">
        <span className="rounded-lg bg-cyan-50 p-2 text-cyan-700">
          <Icon className="h-4 w-4" />
        </span>
        <div>
          <p className="text-xs text-slate-500">{label}</p>
          <p className="mt-0.5 font-medium text-slate-900">{value}</p>
        </div>
      </div>
    </div>
  )
}
function Info({ label, value, mono }: { label: string; value?: string; mono?: boolean }) {
  return (
    <div>
      <dt className="text-slate-500">{label}</dt>
      <dd className={`mt-1 break-all text-slate-700 ${mono ? 'font-mono text-xs' : ''}`}>
        {value || 'Not provided'}
      </dd>
    </div>
  )
}
