'use client'

import { useCurrentUser } from '../../auth/hooks'
import { TestDBSection } from './test-db-section'

export function TestDBDemo() {
  const { data: user } = useCurrentUser()
  return <TestDBSection user={user ?? null} />
}
