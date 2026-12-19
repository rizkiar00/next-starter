import { QueryClient } from '@tanstack/react-query'
import axios from 'axios'

function makeQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        refetchOnWindowFocus: false,
        retry: (failureCount, error) =>
          (!axios.isAxiosError(error) || error.response?.status !== 401) && failureCount < 1,
        staleTime: 30_000,
      },
      mutations: { retry: false },
    },
  })
}

// The browser's one client. Components import it to update the cache after a
// change (sign-in, sign-out, edits).
export const queryClient = makeQueryClient()

// Client components are also rendered on the server. There each request gets
// its own client, so one visitor's cache never leaks into another's page.
export function getQueryClient() {
  return typeof window === 'undefined' ? makeQueryClient() : queryClient
}
