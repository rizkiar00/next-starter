// @vitest-environment node
import { describe, expect, it, vi } from 'vitest'
import { browserIP, proxyRequest, upstreamURL } from './api-proxy'

const config = { apiBaseUrl: 'https://be.example.com', proxySecret: 'shh' }

function backend(response: Response) {
  return vi.fn<typeof fetch>().mockResolvedValue(response)
}

function sentRequest(fetchMock: ReturnType<typeof backend>) {
  const [url, init] = fetchMock.mock.calls[0]
  return { url: String(url), headers: new Headers(init?.headers), init }
}

describe('browserIP', () => {
  it('takes the rightmost X-Forwarded-For entry, added by the platform', () => {
    expect(browserIP('6.6.6.6, 203.0.113.9')).toBe('203.0.113.9')
    expect(browserIP('203.0.113.9')).toBe('203.0.113.9')
    expect(browserIP(null)).toBeUndefined()
  })
})

describe('upstreamURL', () => {
  it('joins the path and keeps the query string', () => {
    expect(upstreamURL('https://be.example.com', ['test_db'], '?page=2').href).toBe(
      'https://be.example.com/test_db?page=2',
    )
    expect(upstreamURL('https://be.example.com/', ['auth', 'me'], '').href).toBe(
      'https://be.example.com/auth/me',
    )
  })
})

describe('proxyRequest', () => {
  it('forwards the request with the browser IP and the shared secret', async () => {
    const fetchMock = backend(Response.json({ code: 'SUCCESS' }, { status: 201 }))
    const request = new Request('https://rizkistarter.com/api/test_db?x=1', {
      method: 'POST',
      headers: {
        cookie: 'access_token=abc',
        'content-type': 'application/json',
        'x-forwarded-for': '6.6.6.6, 203.0.113.9',
        // A visitor trying to choose their own IP and secret:
        'x-client-ip': '1.2.3.4',
        'x-proxy-secret': 'guess',
      },
      body: JSON.stringify({ desc_test: 'hi' }),
    })

    const response = await proxyRequest(request, ['test_db'], config, fetchMock)

    expect(response.status).toBe(201)
    const sent = sentRequest(fetchMock)
    expect(sent.url).toBe('https://be.example.com/test_db?x=1')
    expect(sent.init?.method).toBe('POST')
    expect(new TextDecoder().decode(sent.init?.body as ArrayBuffer)).toBe('{"desc_test":"hi"}')
    expect(sent.headers.get('cookie')).toBe('access_token=abc')
    expect(sent.headers.get('x-client-ip')).toBe('203.0.113.9')
    expect(sent.headers.get('x-proxy-secret')).toBe('shh')
    expect(sent.headers.get('host')).toBeNull()
  })

  it('sends no client-IP headers without a secret, and drops the ones the browser sent', async () => {
    const fetchMock = backend(Response.json({}))
    const request = new Request('https://rizkistarter.com/api/auth/me', {
      headers: { 'x-forwarded-for': '203.0.113.9', 'x-client-ip': '1.2.3.4', 'x-proxy-secret': 'guess' },
    })

    await proxyRequest(request, ['auth', 'me'], { apiBaseUrl: config.apiBaseUrl }, fetchMock)

    const sent = sentRequest(fetchMock)
    expect(sent.headers.get('x-client-ip')).toBeNull()
    expect(sent.headers.get('x-proxy-secret')).toBeNull()
  })

  it('passes every Set-Cookie header back to the browser', async () => {
    const headers = new Headers({ 'content-type': 'application/json' })
    headers.append('set-cookie', 'access_token=abc; Path=/; HttpOnly; Secure; SameSite=Strict')
    headers.append('set-cookie', 'other=1; Path=/')
    const fetchMock = backend(new Response('{"code":"SUCCESS"}', { status: 200, headers }))

    const response = await proxyRequest(
      new Request('https://rizkistarter.com/api/auth/login', { method: 'POST', body: '{}' }),
      ['auth', 'login'],
      config,
      fetchMock,
    )

    expect(response.headers.getSetCookie()).toEqual([
      'access_token=abc; Path=/; HttpOnly; Secure; SameSite=Strict',
      'other=1; Path=/',
    ])
    expect(await response.json()).toEqual({ code: 'SUCCESS' })
  })

  it('answers 502 in the API error shape when the backend is unreachable', async () => {
    const fetchMock = vi.fn<typeof fetch>().mockRejectedValue(new TypeError('fetch failed'))

    const response = await proxyRequest(
      new Request('https://rizkistarter.com/api/health'),
      ['health'],
      config,
      fetchMock,
    )

    expect(response.status).toBe(502)
    expect(await response.json()).toEqual({ code: 'ERR_BAD_GATEWAY', message: 'Could not reach the API.' })
  })

  it('refuses dot segments and a missing backend URL', async () => {
    const fetchMock = backend(Response.json({}))
    const request = new Request('https://rizkistarter.com/api/x')

    expect((await proxyRequest(request, ['..', 'admin'], config, fetchMock)).status).toBe(400)
    expect((await proxyRequest(request, ['x'], {}, fetchMock)).status).toBe(500)
    expect(fetchMock).not.toHaveBeenCalled()
  })
})
