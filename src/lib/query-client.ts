import { QueryClient } from '@tanstack/react-query'
import axios from 'axios'

export const queryClient = new QueryClient({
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
