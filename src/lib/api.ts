import axios from 'axios'
import { env } from '../config/env'
import { clearToken, getToken } from './auth-token'

export const api = axios.create({
  baseURL: env.apiBaseUrl,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use((config) => {
  const token = getToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      clearToken()
      window.location.assign('/login')
    }
    return Promise.reject(error)
  },
)

export type ApiEnvelope<T> = {
  code: string
  message: string
  data: T
  meta?: unknown
}

export async function unwrapApi<T>(promise: Promise<{ data: ApiEnvelope<T> }>): Promise<T> {
  const response = await promise
  return response.data.data
}
