import axios from 'axios'
import { describe, expect, it } from 'vitest'
import { api, getApiErrorMessage } from './api'

describe('API client', () => {
  it('uses the same-origin Nginx proxy prefix', () => {
    expect(api.defaults.baseURL).toBe('/api')
  })
})

describe('getApiErrorMessage', () => {
  it('uses the API error message', () => {
    const error = new axios.AxiosError('Bad request', 'ERR_BAD_REQUEST', undefined, undefined, {
      data: { code: 'ERR_BAD_REQUEST', message: 'invalid input' },
      status: 400,
      statusText: 'Bad Request',
      headers: {},
      config: { headers: {} as never },
    })
    expect(getApiErrorMessage(error)).toBe('invalid input')
  })
  it('explains network errors', () => {
    expect(getApiErrorMessage(new axios.AxiosError('Network Error'))).toContain('Could not reach')
  })
  it('uses a supplied fallback', () => {
    expect(getApiErrorMessage({}, 'Fallback message')).toBe('Fallback message')
  })
})
