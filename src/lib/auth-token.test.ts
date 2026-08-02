import { beforeEach, describe, expect, it, vi } from 'vitest'
import { clearToken, getToken, setToken } from './auth-token'

describe('auth token storage', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.useRealTimers()
  })
  it('stores and reads a valid token', () => {
    setToken('token-value', 3600)
    expect(getToken()).toBe('token-value')
  })
  it('clears an expired token', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-01-01T00:00:00Z'))
    setToken('expired', 1)
    vi.advanceTimersByTime(1001)
    expect(getToken()).toBeNull()
    expect(localStorage.length).toBe(0)
  })
  it('clears token data explicitly', () => {
    setToken('token-value', 3600)
    clearToken()
    expect(getToken()).toBeNull()
  })
})
