import { api, type ApiResponse, type EmptyApiResponse, type PaginatedApiResponse } from '../../lib/api'
import type { TestDBItem, TestDBList, TestDBListParams, TestDBPayload } from './types'

export async function getTestDBList(params: TestDBListParams): Promise<TestDBList> {
  const { data } = await api.get<PaginatedApiResponse<TestDBItem>>('/test_db', { params })
  return { items: data.data, meta: data.meta }
}
export async function createTestDB(payload: TestDBPayload) {
  return (await api.post<ApiResponse<TestDBItem>>('/test_db', payload)).data
}
export async function updateTestDB(testId: string, payload: TestDBPayload) {
  return (await api.put<ApiResponse<TestDBItem>>(`/test_db/${testId}`, payload)).data
}
export async function deleteTestDB(testId: string) {
  return (await api.delete<EmptyApiResponse>(`/test_db/${testId}`)).data
}
