const defaultApiBaseUrl = 'https://rizkistarter.com'

export const env = {
  apiBaseUrl: (import.meta.env.VITE_API_BASE_URL || defaultApiBaseUrl).replace(/\/$/, ''),
}
