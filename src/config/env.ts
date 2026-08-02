const apiBaseUrl = import.meta.env.VITE_API_BASE_URL

if (!apiBaseUrl) {
  throw new Error('VITE_API_BASE_URL is required. Set it before starting or building the app.')
}

export const env = {
  apiBaseUrl: apiBaseUrl.replace(/\/$/, ''),
}
