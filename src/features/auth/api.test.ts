import axios from 'axios'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { api } from '../../lib/api'
import { getCurrentUser } from './api'

function httpError(status: number) {
  return new axios.AxiosError('Request failed', 'ERR_BAD_REQUEST', undefined, undefined, {
    data: {},
    status,
    statusText: '',
    headers: {},
    config: { headers: {} as never },
  })
}

describe('getCurrentUser', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('returns null for guests instead of failing', async () => {
    vi.spyOn(api, 'get').mockRejectedValue(httpError(401))
    await expect(getCurrentUser()).resolves.toBeNull()
  })

  it('still reports other errors', async () => {
    vi.spyOn(api, 'get').mockRejectedValue(httpError(500))
    await expect(getCurrentUser()).rejects.toThrow()
  })
})
