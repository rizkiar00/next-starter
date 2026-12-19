import { useSyncExternalStore } from 'react'

// The requests this page sent to the API, newest first. Kept in memory for
// this tab only: nothing is stored or sent anywhere.

export type LoggedRequest = {
  id: number
  method: string
  /** Path for display, with long record IDs shortened. */
  path: string
  /** Full path and query, for the tooltip. */
  url: string
  /** HTTP status, or null when the API could not be reached. */
  status: number | null
  durationMs: number
  /** The API error code, for failed requests. */
  code?: string
}

const MAX_ENTRIES = 20
const UUID = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi

let entries: LoggedRequest[] = []
let nextId = 1
const listeners = new Set<() => void>()
const noEntries: LoggedRequest[] = []

export function shortenPath(path: string) {
  return path.replace(UUID, (id) => `${id.slice(0, 8)}…`)
}

export function recordRequest(entry: Omit<LoggedRequest, 'id' | 'path'>) {
  const pathOnly = entry.url.split('?')[0]
  entries = [{ ...entry, id: nextId++, path: shortenPath(pathOnly) }, ...entries].slice(0, MAX_ENTRIES)
  listeners.forEach((listener) => listener())
}

export function clearRequestLog() {
  entries = []
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function useRequestLog() {
  return useSyncExternalStore(
    subscribe,
    () => entries,
    () => noEntries,
  )
}
