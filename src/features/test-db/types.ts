import type { PaginationMeta } from '../../lib/api'

// Mirrors the backend rule: required, trimmed, at most 255 characters.
export const MAX_DESC_LENGTH = 255

export type TestDBItem = {
  test_id: string
  desc_test: string
  /** Username of the creator, or null for a guest. */
  created_by: string | null
  created_at: string
  /** Username of the last editor, or null for a guest or a hidden member. */
  updated_by: string | null
  updated_at: string | null
  /** Another signed-in user made the last change; only admins and that user see the name. */
  updated_by_hidden: boolean
  /** Whether the current visitor may delete this row. */
  can_delete: boolean
}
export type TestDBPayload = { desc_test: string }
export type TestDBOrderBy = 'created_at' | 'updated_at' | 'desc_test' | 'test_id'
export type TestDBOrderDir = 'asc' | 'desc'
export type TestDBListParams = {
  page: number
  limit: number
  order_by: TestDBOrderBy
  order_dir: TestDBOrderDir
  /** Only rows the signed-in visitor created. */
  mine?: boolean
}
export type TestDBList = { items: TestDBItem[]; meta: PaginationMeta }
