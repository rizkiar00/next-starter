import { MAX_DESC_LENGTH } from './types'

/** Characters as the backend counts them (Unicode code points, not UTF-16 units). */
export function countCharacters(value: string) {
  return Array.from(value).length
}

/** Returns an error message, or '' when the description is valid. */
export function validateDescription(value: string) {
  const trimmed = value.trim()
  if (!trimmed) return 'Description is required.'
  if (countCharacters(trimmed) > MAX_DESC_LENGTH) return `Keep it to ${MAX_DESC_LENGTH} characters or fewer.`
  return ''
}
