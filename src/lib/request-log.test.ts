import { afterEach, describe, expect, it } from 'vitest'
import { clearRequestLog, recordRequest, shortenPath } from './request-log'
import { act, renderHook } from '@testing-library/react'
import { useRequestLog } from './request-log'

describe('request log', () => {
  afterEach(() => {
    clearRequestLog()
  })

  it('shortens record IDs in the displayed path', () => {
    expect(shortenPath('/test_db/3f2a9c1e-1111-4222-8333-444455556666')).toBe('/test_db/3f2a9c1e…')
  })

  it('lists requests newest first, keeps the query for the tooltip, and caps the list', () => {
    const { result } = renderHook(() => useRequestLog())

    act(() => {
      recordRequest({ method: 'GET', url: '/test_db?page=1', status: 200, durationMs: 20 })
      recordRequest({ method: 'POST', url: '/test_db', status: 429, durationMs: 31, code: 'ERR_GUEST_LIMIT' })
    })

    expect(result.current.map((entry) => [entry.method, entry.path, entry.status])).toEqual([
      ['POST', '/test_db', 429],
      ['GET', '/test_db', 200],
    ])
    expect(result.current[1].url).toBe('/test_db?page=1')

    act(() => {
      for (let i = 0; i < 30; i++)
        recordRequest({ method: 'GET', url: '/health', status: 200, durationMs: 1 })
    })
    expect(result.current).toHaveLength(20)
  })
})
