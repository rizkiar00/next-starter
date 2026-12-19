import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export const metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <div className="panel max-w-md p-8 text-center">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Page not found</h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          This address does not exist. The demo and everything else start from the dashboard.
        </p>
        <Link href="/dashboard" className="btn-primary mt-6">
          <ArrowLeft className="h-4 w-4" />
          Go to the dashboard
        </Link>
      </div>
    </main>
  )
}
