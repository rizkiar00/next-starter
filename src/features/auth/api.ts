import { api, getApiStatus, type ApiResponse, type EmptyApiResponse } from '../../lib/api'
import type {
  AuthUser,
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  ResetPasswordRequest,
  VerifyEmailRequest,
} from './types'

export async function login(payload: LoginRequest) {
  return (await api.post<ApiResponse<LoginResponse>>('/auth/login', payload)).data
}
export async function registerUser(payload: RegisterRequest) {
  return (await api.post<ApiResponse<AuthUser>>('/auth/register', payload)).data
}
export async function verifyEmail(payload: VerifyEmailRequest) {
  return (await api.post<EmptyApiResponse>('/auth/verify-email', payload)).data
}
export async function resendVerification(email: string) {
  return (await api.post<EmptyApiResponse>('/auth/resend-verification', { email })).data
}
export async function forgotPassword(email: string) {
  return (await api.post<EmptyApiResponse>('/auth/forgot-password', { email })).data
}
export async function resetPassword(payload: ResetPasswordRequest) {
  return (await api.post<EmptyApiResponse>('/auth/reset-password', payload)).data
}
// Returns null for guests: a 401 here only means "not signed in".
export async function getCurrentUser(): Promise<AuthUser | null> {
  try {
    return (await api.get<ApiResponse<AuthUser>>('/auth/me')).data.data
  } catch (error) {
    if (getApiStatus(error) === 401) return null
    throw error
  }
}
export async function logout() {
  return (await api.post<EmptyApiResponse>('/auth/logout')).data
}
