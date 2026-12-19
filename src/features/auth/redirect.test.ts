import { describe, expect, it } from 'vitest'
import { firstParam, safeNextPath } from './redirect'

describe('safeNextPath', () => {
  it('keeps paths on this site', () => {
    expect(safeNextPath('/dashboard')).toBe('/dashboard')
    expect(safeNextPath('/profile?tab=1')).toBe('/profile?tab=1')
  })

  it('refuses anything that could leave the site', () => {
    for (const value of [
      '//evil.example',
      '/\\evil.example',
      'https://evil.example',
      'dashboard',
      '',
      undefined,
    ]) {
      expect(safeNextPath(value)).toBe('/dashboard')
    }
  })
})

describe('firstParam', () => {
  it('uses the first value of a repeated parameter', () => {
    expect(firstParam(['a', 'b'])).toBe('a')
    expect(firstParam('a')).toBe('a')
    expect(firstParam(undefined)).toBeUndefined()
  })
})
