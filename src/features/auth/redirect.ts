// Where to go after signing in. Only paths on this site are allowed, so a
// crafted link such as /login?next=//evil.example cannot send people away.
export function safeNextPath(value: string | undefined, fallback = '/dashboard') {
  if (!value || !value.startsWith('/') || value.startsWith('//') || value.startsWith('/\\')) return fallback
  return value
}

// A search parameter can repeat (?a=1&a=2); the pages only use the first one.
export function firstParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value
}

export type SearchParams = Promise<Record<string, string | string[] | undefined>>
