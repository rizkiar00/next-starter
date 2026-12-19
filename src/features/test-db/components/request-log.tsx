'use client'

import { ChevronDown } from 'lucide-react'
import { useRequestLog, type LoggedRequest } from '../../../lib/request-log'

// Shows the backend at work: every request this page sent, with its status
// coloured by outcome (posted 2xx, hold 4xx, reject 5xx or no answer).
export function RequestLog() {
  const entries = useRequestLog()

  return (
    <>
      <section className="panel hidden self-start lg:block" aria-labelledby="request-log-title">
        <div className="border-b border-slate-200 px-4 py-3">
          <h2 id="request-log-title" className="text-base font-semibold">
            Request log
          </h2>
          <p className="mt-0.5 text-xs leading-5 text-slate-500">
            What this page sent to the Go API, newest first.
          </p>
        </div>
        <Entries entries={entries} />
      </section>

      <details className="panel group lg:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-sm font-semibold text-slate-900">
          Request log ({entries.length})
          <ChevronDown className="h-4 w-4 text-slate-500 transition group-open:rotate-180" />
        </summary>
        <div className="border-t border-slate-200">
          <Entries entries={entries} />
        </div>
      </details>
    </>
  )
}

function Entries({ entries }: { entries: LoggedRequest[] }) {
  if (!entries.length) {
    return <p className="px-4 py-6 text-sm text-slate-500">No requests yet.</p>
  }

  return (
    <ol className="max-h-[28rem] divide-y divide-slate-100 overflow-y-auto">
      {entries.map((entry) => (
        <li key={entry.id} className="px-4 py-2.5 motion-safe:animate-log-in">
          <div className="flex items-baseline gap-2 font-mono text-xs">
            <span className="w-12 shrink-0 font-medium text-slate-900">{entry.method}</span>
            <span className="min-w-0 flex-1 truncate text-slate-600" title={entry.url}>
              {entry.path}
            </span>
            <Status status={entry.status} />
          </div>
          <p className="mt-0.5 pl-14 font-mono text-[11px] text-slate-400">
            {entry.code ? `${entry.code}, ` : ''}
            {entry.durationMs} ms
          </p>
        </li>
      ))}
    </ol>
  )
}

function Status({ status }: { status: number | null }) {
  const tone =
    status === null || status >= 500
      ? 'bg-reject-50 text-reject-700'
      : status >= 400
        ? 'bg-hold-50 text-hold-700'
        : 'bg-posted-50 text-posted-700'
  return <span className={`shrink-0 rounded px-1.5 py-0.5 font-medium ${tone}`}>{status ?? 'No answer'}</span>
}
