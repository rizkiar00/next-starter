import { describe, expect, it } from 'vitest'
import { countCharacters, validateDescription } from './validation'

describe('validateDescription', () => {
  it('requires non-blank text', () => {
    expect(validateDescription('')).not.toBe('')
    expect(validateDescription('   ')).not.toBe('')
  })
  it('accepts up to 255 characters after trimming', () => {
    expect(validateDescription(`  ${'a'.repeat(255)}  `)).toBe('')
    expect(validateDescription('a'.repeat(256))).not.toBe('')
  })
  it('counts characters like the backend, so emoji count once', () => {
    expect(countCharacters('😀')).toBe(1)
    expect(validateDescription('😀'.repeat(255))).toBe('')
  })
})
