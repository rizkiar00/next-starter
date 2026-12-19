import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import type { ReactNode } from 'react'

export function AuthShell({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children: ReactNode
}) {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <Link
          href="/dashboard"
          className="mb-6 block text-center font-semibold tracking-tight text-slate-900"
        >
          Rizki Starter
        </Link>
        <section className="panel p-6 sm:p-8">
          <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
          <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
          <div className="mt-7">{children}</div>
        </section>
        <Link href="/dashboard" className="link mt-6 flex items-center justify-center gap-2 text-sm">
          <ArrowLeft className="h-4 w-4" />
          Back to the dashboard
        </Link>
      </div>
    </main>
  )
}
