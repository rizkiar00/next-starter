import {
  ArrowDown,
  BookOpen,
  Boxes,
  Github,
  KeyRound,
  ShieldCheck,
  Timer,
  type LucideIcon,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCurrentUser } from '../features/auth/hooks'
import { TestDBSection } from '../features/test-db/components/test-db-section'

const SWAGGER_URL = 'https://be.rizkistarter.com/swagger'
const BACKEND_REPO = 'https://github.com/rizkiar00/go-starter'
const FRONTEND_REPO = 'https://github.com/rizkiar00/next-starter'

const features: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: KeyRound,
    title: 'Complete authentication',
    body: 'Registration with email verification, login, logout and password reset. Sessions live in an HttpOnly cookie, so page scripts never see the token.',
  },
  {
    icon: ShieldCheck,
    title: 'Role-based access',
    body: 'Every private endpoint is checked against the caller’s role and its allowed actions, stored in PostgreSQL and manageable through the API.',
  },
  {
    icon: Timer,
    title: 'Abuse protection',
    body: 'Per-IP and per-account change limits, daily caps, a daily email budget and failed-login lockout keep a public demo cheap and safe.',
  },
  {
    icon: Boxes,
    title: 'Clean architecture',
    body: 'Controller, usecase and repository layers, routes generated from an OpenAPI contract, SQL migrations and unit tests.',
  },
]

const stack = [
  { label: 'Backend', items: ['Go', 'Echo', 'GORM', 'PostgreSQL (Neon)', 'JWT', 'OpenAPI'] },
  { label: 'Frontend', items: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'TanStack Query'] },
  { label: 'Infrastructure', items: ['Docker', 'Nginx', 'Google Cloud Run'] },
]

export function DashboardPage() {
  const { data: user } = useCurrentUser()
  const firstName = user?.full_name?.split(' ')[0] || user?.username

  return (
    <div className="space-y-14">
      <section className="pt-4">
        <p className="eyebrow">{firstName ? `Welcome back, ${firstName}` : 'Full-stack starter project'}</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
          A production-style Go API with a React console on top.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
          Rizki Starter is a starter kit for building backend services the way they are built at work: clean
          layers, a contract-first REST API, real authentication and access control, deployed on Google Cloud
          Run. Everything on this page talks to the live API.
        </p>
        <p className="mt-4 text-sm text-slate-500">
          Built by{' '}
          <Link to="/profile" className="link font-medium">
            Rizki Achmad Riyanto
          </Link>
          , backend engineer (Go).
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href="#demo" className="btn-primary">
            <ArrowDown className="h-4 w-4" />
            Try the live demo
          </a>
          <a href={SWAGGER_URL} target="_blank" rel="noreferrer" className="btn-secondary">
            <BookOpen className="h-4 w-4" />
            API docs (Swagger)
          </a>
          <a href={BACKEND_REPO} target="_blank" rel="noreferrer" className="btn-secondary">
            <Github className="h-4 w-4" />
            Backend code
          </a>
          <a href={FRONTEND_REPO} target="_blank" rel="noreferrer" className="btn-secondary">
            <Github className="h-4 w-4" />
            Frontend code
          </a>
        </div>
      </section>

      <section>
        <p className="eyebrow">What is inside</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {features.map(({ icon: Icon, title, body }) => (
            <article key={title} className="panel p-5">
              <span className="inline-flex rounded-lg bg-cyan-50 p-2 text-cyan-700">
                <Icon className="h-5 w-5" />
              </span>
              <h2 className="mt-4 font-semibold text-slate-900">{title}</h2>
              <p className="mt-1.5 text-sm leading-6 text-slate-600">{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <p className="eyebrow">Tech stack</p>
        <div className="panel mt-4 divide-y divide-slate-200">
          {stack.map((group) => (
            <div key={group.label} className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center">
              <p className="w-36 shrink-0 text-sm font-medium text-slate-500">{group.label}</p>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm text-slate-700"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <TestDBSection user={user ?? null} />
    </div>
  )
}
