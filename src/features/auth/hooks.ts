import { useQuery } from '@tanstack/react-query'
import { getCurrentUser } from './api'

export const authKeys = { me: ['auth', 'me'] as const }

export function useCurrentUser(enabled = true) {
  return useQuery({ queryKey: authKeys.me, queryFn: getCurrentUser, enabled })
}
