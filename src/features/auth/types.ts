export type AuthUser = {
  user_id: string
  full_name?: string
  username: string
  email?: string
  role: string
}

export type LoginRequest = { username: string; password: string }
export type LoginResponse = { access_token: string; token_type: string; expires_in: number }
export type RegisterRequest = { full_name: string; username: string; email: string; password: string }
export type VerifyEmailRequest = { email: string; code: string }
export type ResetPasswordRequest = { email: string; code: string; new_password: string }
