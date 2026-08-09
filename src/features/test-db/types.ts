import type { PaginationMeta } from '../../lib/api'

export type TestDBItem = {
  test_id: string
  desc_test: string | null
  created_by?: string | null
  created_at?: string | null
  updated_by?: string | null
  updated_at?: string | null
}
export type TestDBPayload = { desc_test: string | null }
export type TestDBOrderBy = 'test_id' | 'desc_test'
export type TestDBOrderDir = 'asc' | 'desc'
export type TestDBListParams = {
  page: number
  limit: number
  order_by: TestDBOrderBy
  order_dir: TestDBOrderDir
}
export type TestDBList = { items: TestDBItem[]; meta: PaginationMeta }
