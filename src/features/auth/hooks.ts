import { useQuery } from '@tanstack/react-query'
import { getCurrentUser } from './api'

export const authKeys = { me: ['auth', 'me'] as const }

// The signed-in user, or null for a guest.
export function useCurrentUser() {
  return useQuery({ queryKey: authKeys.me, queryFn: getCurrentUser, staleTime: 60_000 })
}
