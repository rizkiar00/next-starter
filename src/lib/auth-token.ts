const TOKEN_KEY = 'rizki-starter.access-token'
const TOKEN_EXPIRES_AT_KEY = 'rizki-starter.token-expires-at'

function storage() {
  return typeof window === 'undefined' ? null : window.localStorage
}

export function getToken() {
  const expiresAt = Number(storage()?.getItem(TOKEN_EXPIRES_AT_KEY) || 0)
  if (expiresAt && Date.now() >= expiresAt) {
    clearToken()
    return null
  }
  return storage()?.getItem(TOKEN_KEY) ?? null
}

export function setToken(token: string, expiresInSeconds: number) {
  storage()?.setItem(TOKEN_KEY, token)
  storage()?.setItem(TOKEN_EXPIRES_AT_KEY, String(Date.now() + expiresInSeconds * 1000))
}

export function clearToken() {
  storage()?.removeItem(TOKEN_KEY)
  storage()?.removeItem(TOKEN_EXPIRES_AT_KEY)
}
