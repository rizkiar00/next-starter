import axios, { type InternalAxiosRequestConfig } from 'axios'
import { recordRequest } from './request-log'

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

// Every request is timed and added to the page's request log, which the
// dashboard shows next to the Test DB table.
type TimedConfig = InternalAxiosRequestConfig & { startedAt?: number }

function logRequest(config: TimedConfig, status: number | null, code?: string) {
  if (typeof window === 'undefined') return
  const query = config.params ? new URLSearchParams(definedParams(config.params)).toString() : ''
  recordRequest({
    method: (config.method ?? 'get').toUpperCase(),
    url: `${config.url ?? ''}${query ? `?${query}` : ''}`,
    status,
    durationMs: config.startedAt === undefined ? 0 : Math.round(performance.now() - config.startedAt),
    code,
  })
}

function definedParams(params: Record<string, unknown>) {
  return Object.entries(params)
    .filter(([, value]) => value !== undefined && value !== null)
    .map(([key, value]) => [key, String(value)])
}

api.interceptors.request.use((config: TimedConfig) => {
  config.startedAt = performance.now()
  return config
})
api.interceptors.response.use(
  (response) => {
    logRequest(response.config, response.status)
    return response
  },
  (error) => {
    if (axios.isAxiosError<ApiErrorBody>(error) && error.config) {
      logRequest(error.config, error.response?.status ?? null, error.response?.data?.code)
    }
    return Promise.reject(error)
  },
)

// The access token travels in an HttpOnly session cookie that the backend sets
// at login. Requests go to the same origin, so the browser attaches it itself
// and page scripts never see the token. A request without the cookie is
// treated as a guest by the public endpoints.

export function getApiErrorCode(error: unknown) {
  return axios.isAxiosError<ApiErrorBody>(error) ? error.response?.data?.code : undefined
}

export function getApiStatus(error: unknown) {
  return axios.isAxiosError(error) ? error.response?.status : undefined
}

export function getApiErrorMessage(error: unknown, fallback = 'Something went wrong.') {
  if (axios.isAxiosError<ApiErrorBody>(error)) {
    if (!error.response) return 'Could not reach the API. Check your connection and API URL.'
    return error.response.data?.message || fallback
  }
  return error instanceof Error ? error.message : fallback
}
