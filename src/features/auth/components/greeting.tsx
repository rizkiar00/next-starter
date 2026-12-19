'use client'

import { useCurrentUser } from '../hooks'

// The only personalised line on the dashboard; guests see nothing here. The
// rest of the page is the same for everyone and renders on the server.
export function Greeting() {
  const { data: user } = useCurrentUser()
  const firstName = user?.full_name?.split(' ')[0] || user?.username
  if (!firstName) return null
  return <p className="mb-3 text-sm text-slate-600">Welcome back, {firstName}.</p>
}
