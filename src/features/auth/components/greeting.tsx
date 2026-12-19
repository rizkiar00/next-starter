'use client'

import { useCurrentUser } from '../hooks'

// The only personalised line on the dashboard. The rest of the page is the
// same for everyone and renders on the server.
export function Greeting({ fallback }: { fallback: string }) {
  const { data: user } = useCurrentUser()
  const firstName = user?.full_name?.split(' ')[0] || user?.username
  return <>{firstName ? `Welcome back, ${firstName}` : fallback}</>
}
