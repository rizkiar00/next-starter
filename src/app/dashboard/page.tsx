import type { Metadata } from 'next'
import Link from 'next/link'
import { Greeting } from '../../features/auth/components/greeting'
import { RequestLog } from '../../features/test-db/components/request-log'
import { TestDBDemo } from '../../features/test-db/components/test-db-demo'
import { BACKEND_REPO, FRONTEND_REPO, SWAGGER_URL } from '../../lib/site'

export const metadata: Metadata = {
  title: { absolute: 'Rizki Starter: a Go backend you can try from your browser' },
}

// Engineering decisions, each as the problem and what the code does about it.
// No limit numbers here: the backend owns them and may change them.
const decisions = [
  {
    title: 'Sessions a script cannot read',
    body: 'The API sets the login token in an HttpOnly cookie. Page scripts never see it, so an injected script has nothing to steal.',
  },
  {
    title: 'A public demo that stays cheap',
    body: 'Guests and accounts each get their own change limit, with a daily cap for the whole demo. The counting runs in PostgreSQL under a lock, so parallel requests cannot slip past it.',
  },
  {
    title: 'Limits per visitor, not per proxy',
    body: 'Every browser request reaches the API through this site, so the frontend passes the visitor’s IP along with a shared secret. Without the secret, the API ignores the header.',
  },
  {
    title: 'Sign-in that does not reveal accounts',
    body: 'An unknown username and a wrong password get the same answer in the same time, and repeated failures lock the account for a while.',
  },
  {
    title: 'Cleanup without a scheduler',
    body: 'There is no cron job. The first change after a day has passed clears old guest records and expired data, so nothing runs while the site is idle.',
  },
  {
    title: 'Contract first',
    body: 'Routes are generated from an OpenAPI contract, which is also the Swagger page. Controller, usecase and repository layers keep the rules above in one place, covered by unit tests.',
  },
]

export default function DashboardPage() {
  return (
    <div className="space-y-16">
      <section>
        <Greeting />
        <h1 className="max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
          A Go backend you can try from this page.
        </h1>
        <p className="mt-4 max-w-prose text-base leading-7 text-slate-600">
          Add or edit a record in the table below. Each change is a real API request, checked for access and
          limits by the backend, and the request log shows what was sent and how the API answered.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
          <p className="text-slate-600">
            Built by{' '}
            <Link href="/profile" className="link">
              Rizki Achmad Riyanto
            </Link>
            , backend engineer.
          </p>
          <Link href="/profile" className="btn-secondary">
            About me and résumé
          </Link>
        </div>
      </section>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <TestDBDemo />
        <RequestLog />
      </div>

      <section aria-labelledby="decisions-title" className="max-w-4xl">
        <h2 id="decisions-title" className="text-2xl font-semibold tracking-tight">
          How it’s built
        </h2>
        <dl className="mt-5 border-t border-slate-200">
          {decisions.map((decision) => (
            <div
              key={decision.title}
              className="grid gap-1 border-b border-slate-200 py-4 sm:grid-cols-[16rem_minmax(0,1fr)] sm:gap-6"
            >
              <dt className="font-semibold text-slate-900">{decision.title}</dt>
              <dd className="max-w-prose text-sm leading-6 text-slate-600">{decision.body}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 max-w-prose text-sm leading-6 text-slate-600">
          Go, Echo, GORM and PostgreSQL on Neon behind the API; Next.js, React, TypeScript, Tailwind CSS and
          TanStack Query in front; both deployed with Docker on Google Cloud Run.
        </p>
        <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <a href={SWAGGER_URL} target="_blank" rel="noreferrer" className="link">
            API docs (Swagger)
          </a>
          <a href={BACKEND_REPO} target="_blank" rel="noreferrer" className="link">
            Backend code
          </a>
          <a href={FRONTEND_REPO} target="_blank" rel="noreferrer" className="link">
            Frontend code
          </a>
        </p>
      </section>
    </div>
  )
}
