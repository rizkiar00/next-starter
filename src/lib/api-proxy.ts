// Same-origin proxy from /api/* to the Go backend. The browser only ever talks
// to this site, so the backend's session cookie lands on this domain.

export type ProxyConfig = {
  /** Backend base URL, e.g. https://be.rizkistarter.com. */
  apiBaseUrl?: string
  /** Shared with the backend's HTTP_PROXY_SECRET; lets it trust X-Client-IP. */
  proxySecret?: string
}

// Hop-by-hop headers belong to one connection, not the request. Host must be
// the backend's. The client-IP headers are always set here, never passed on
// from the browser, so a visitor cannot pick their own IP.
const REQUEST_HEADERS_TO_DROP = new Set([
  'connection',
  'content-length',
  'host',
  'keep-alive',
  'proxy-authenticate',
  'proxy-authorization',
  'te',
  'trailer',
  'transfer-encoding',
  'upgrade',
  'x-client-ip',
  'x-proxy-secret',
])

// fetch() already decompressed the body, so the encoding and length headers
// no longer describe it. Set-Cookie is copied separately to keep every cookie.
const RESPONSE_HEADERS_TO_DROP = new Set([
  'connection',
  'content-encoding',
  'content-length',
  'keep-alive',
  'set-cookie',
  'te',
  'trailer',
  'transfer-encoding',
  'upgrade',
])

const UPSTREAM_TIMEOUT_MS = 60_000

// The browser IP is the rightmost X-Forwarded-For entry, the one added by the
// platform in front of this server (Cloud Run). Entries to its left were sent
// by the client and are not trusted.
export function browserIP(forwardedFor: string | null) {
  return forwardedFor?.split(',').at(-1)?.trim() || undefined
}

export function upstreamURL(apiBaseUrl: string, path: string[], search: string) {
  const root = apiBaseUrl.endsWith('/') ? apiBaseUrl : `${apiBaseUrl}/`
  return new URL(path.map(encodeURIComponent).join('/') + search, root)
}

export function upstreamHeaders(incoming: Headers, config: ProxyConfig) {
  const headers = new Headers()
  incoming.forEach((value, key) => {
    if (!REQUEST_HEADERS_TO_DROP.has(key)) headers.set(key, value)
  })

  const ip = browserIP(incoming.get('x-forwarded-for'))
  if (config.proxySecret && ip) {
    headers.set('x-client-ip', ip)
    headers.set('x-proxy-secret', config.proxySecret)
  }
  return headers
}

function errorResponse(status: number, code: string, message: string) {
  return Response.json({ code, message }, { status })
}

export async function proxyRequest(
  request: Request,
  path: string[],
  config: ProxyConfig,
  fetchImpl: typeof fetch = fetch,
) {
  if (!config.apiBaseUrl) {
    return errorResponse(500, 'ERR_PROXY_CONFIG', 'API_BASE_URL is not set on the frontend server.')
  }
  if (path.some((segment) => segment === '.' || segment === '..')) {
    return errorResponse(400, 'ERR_BAD_REQUEST', 'Invalid API path.')
  }

  const method = request.method
  const target = upstreamURL(config.apiBaseUrl, path, new URL(request.url).search)
  const body = method === 'GET' || method === 'HEAD' ? undefined : await request.arrayBuffer()

  let upstream: Response
  try {
    upstream = await fetchImpl(target, {
      method,
      headers: upstreamHeaders(request.headers, config),
      body,
      redirect: 'manual',
      cache: 'no-store',
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    })
  } catch {
    return errorResponse(502, 'ERR_BAD_GATEWAY', 'Could not reach the API.')
  }

  const headers = new Headers()
  upstream.headers.forEach((value, key) => {
    if (!RESPONSE_HEADERS_TO_DROP.has(key)) headers.set(key, value)
  })
  for (const cookie of upstream.headers.getSetCookie()) headers.append('set-cookie', cookie)

  return new Response(method === 'HEAD' ? null : upstream.body, {
    status: upstream.status,
    statusText: upstream.statusText,
    headers,
  })
}
