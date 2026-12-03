import axios, { AxiosError } from 'axios'

export type ApiResponse<T> = {
  code: string
  message: string
  data: T
}

export type EmptyApiResponse = Omit<ApiResponse<never>, 'data'>

export type PaginationMeta = {
  page: number
  limit: number
  total: number
  total_pages: number
  order_by: string
  order_dir: 'asc' | 'desc'
}

export type PaginatedApiResponse<T> = ApiResponse<T[]> & { meta: PaginationMeta }
export type ApiErrorBody = { code?: string; message?: string }

export const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
  timeout: 15_000,
})

// The access token travels in an HttpOnly session cookie that the backend sets
// at login. Requests go to the same origin, so the browser attaches it itself
// and page scripts never see the token.

api.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiErrorBody>) => {
    // A wrong password on the login form is not an expired session.
    const isLoginRequest = error.config?.url?.endsWith('/auth/login')
    if (error.response?.status === 401 && !isLoginRequest) {
      window.dispatchEvent(new Event('auth:unauthorized'))
    }
    return Promise.reject(error)
  },
)

export function getApiErrorMessage(error: unknown, fallback = 'Something went wrong.') {
  if (axios.isAxiosError<ApiErrorBody>(error)) {
    if (!error.response) return 'Could not reach the API. Check your connection and API URL.'
    return error.response.data?.message || fallback
  }
  return error instanceof Error ? error.message : fallback
}
