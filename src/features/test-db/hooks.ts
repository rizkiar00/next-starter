import { useMutation, useQuery } from '@tanstack/react-query'
import { createTestDB, deleteTestDB, getTestDBList, updateTestDB } from './api'
import type { TestDBListParams, TestDBPayload } from './types'

export const testDBKeys = {
  all: ['test-db'] as const,
  list: (params: TestDBListParams) => ['test-db', 'list', params] as const,
}
export function useTestDBList(params: TestDBListParams) {
  return useQuery({
    queryKey: testDBKeys.list(params),
    queryFn: () => getTestDBList(params),
    placeholderData: (previous) => previous,
  })
}
export function useCreateTestDB() {
  return useMutation({ mutationFn: createTestDB })
}
export function useUpdateTestDB() {
  return useMutation({
    mutationFn: ({ testId, payload }: { testId: string; payload: TestDBPayload }) =>
      updateTestDB(testId, payload),
  })
}
export function useDeleteTestDB() {
  return useMutation({ mutationFn: deleteTestDB })
}
