import axios from 'axios'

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
