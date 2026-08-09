import { ChevronLeft, ChevronRight, Database, Pencil, Plus, RefreshCw, Trash2, X } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Field, InlineError, Textarea } from '../components/ui/form'
import { useToast } from '../components/ui/toast'
import {
  useCreateTestDB,
  useDeleteTestDB,
  useTestDBList,
  useUpdateTestDB,
  testDBKeys,
} from '../features/test-db/hooks'
import type { TestDBItem, TestDBListParams } from '../features/test-db/types'
import { getApiErrorMessage } from '../lib/api'
import { queryClient } from '../lib/query-client'

const initialParams: TestDBListParams = { page: 1, limit: 10, order_by: 'test_id', order_dir: 'asc' }
export function TestDBPage() {
  const [params, setParams] = useState(initialParams)
  const [editor, setEditor] = useState<TestDBItem | 'new' | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<TestDBItem | null>(null)
  const query = useTestDBList(params)
  const { showToast } = useToast()
  const deleteMutation = useDeleteTestDB()
  function updateParams(patch: Partial<TestDBListParams>) {
    setParams((current) => ({ ...current, ...patch }))
  }
  async function remove() {
    if (!deleteTarget) return
    try {
      const result = await deleteMutation.mutateAsync(deleteTarget.test_id)
      showToast(result.message || 'Record deleted.')
      setDeleteTarget(null)
      await queryClient.invalidateQueries({ queryKey: testDBKeys.all })
    } catch (error) {
      showToast(getApiErrorMessage(error, 'Could not delete the record.'), 'error')
    }
  }
  const meta = query.data?.meta
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow">Protected resource</p>
          <h2 className="mt-1 text-3xl font-semibold tracking-tight text-slate-900">Test DB records</h2>
          <p className="mt-2 text-sm text-slate-600">Manage rows through the backend CRUD endpoints.</p>
        </div>
        <div className="flex gap-2">
          <button className="btn-secondary" onClick={() => query.refetch()} disabled={query.isFetching}>
            <RefreshCw className={`h-4 w-4 ${query.isFetching ? 'animate-spin' : ''}`} />
            Refresh
          </button>
          <button className="btn-primary" onClick={() => setEditor('new')}>
            <Plus className="h-4 w-4" />
            New record
          </button>
        </div>
      </div>
      <section className="panel overflow-hidden">
        <div className="flex flex-wrap items-center gap-3 border-b border-slate-200 p-4">
          <label className="text-sm text-slate-600">
            Sort by{' '}
            <select
              className="select ml-2"
              value={params.order_by}
              onChange={(event) =>
                updateParams({ order_by: event.target.value as TestDBListParams['order_by'], page: 1 })
              }
            >
              <option value="test_id">ID</option>
              <option value="desc_test">Description</option>
            </select>
          </label>
          <label className="text-sm text-slate-600">
            Direction{' '}
            <select
              className="select ml-2"
              value={params.order_dir}
              onChange={(event) =>
                updateParams({ order_dir: event.target.value as TestDBListParams['order_dir'], page: 1 })
              }
            >
              <option value="asc">Ascending</option>
              <option value="desc">Descending</option>
            </select>
          </label>
          <label className="ml-auto text-sm text-slate-600">
            Rows{' '}
            <select
              className="select ml-2"
              value={params.limit}
              onChange={(event) => updateParams({ limit: Number(event.target.value), page: 1 })}
            >
              <option>10</option>
              <option>25</option>
              <option>50</option>
              <option>100</option>
            </select>
          </label>
        </div>
        {query.isLoading ? (
          <State message="Loading records…" />
        ) : query.isError ? (
          <State message={getApiErrorMessage(query.error, 'Could not load records.')} error />
        ) : !query.data?.items.length ? (
          <EmptyState onCreate={() => setEditor('new')} />
        ) : (
          <div className="overflow-x-auto">
            <table>
              <thead>
                <tr>
                  <th>Test ID</th>
                  <th>Description</th>
                  <th>Created by</th>
                  <th>Created at</th>
                  <th>Updated by</th>
                  <th>Updated at</th>
                  <th className="w-28 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {query.data.items.map((item) => (
                  <tr key={item.test_id}>
                    <td className="font-mono text-xs text-slate-500">{item.test_id}</td>
                    <td>{item.desc_test || <span className="italic text-slate-600">Empty</span>}</td>
                    <td className="font-mono text-xs text-slate-500">{item.created_by || null}</td>
                    <td className="whitespace-nowrap text-sm text-slate-600">
                      <FormattedDate value={item.created_at} />
                    </td>
                    <td className="font-mono text-xs text-slate-500">{item.updated_by || null}</td>
                    <td className="whitespace-nowrap text-sm text-slate-600">
                      <FormattedDate value={item.updated_at} />
                    </td>
                    <td>
                      <div className="flex justify-end gap-1">
                        <button
                          className="icon-button"
                          onClick={() => setEditor(item)}
                          aria-label="Edit record"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          className="icon-button text-rose-400 hover:bg-rose-500/10"
                          onClick={() => setDeleteTarget(item)}
                          aria-label="Delete record"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 p-4 text-sm text-slate-600">
          <p>{meta ? `${meta.total} total record${meta.total === 1 ? '' : 's'}` : '—'}</p>
          <div className="flex items-center gap-3">
            <button
              className="icon-button"
              disabled={!meta || params.page <= 1}
              onClick={() => updateParams({ page: params.page - 1 })}
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span>
              Page {meta?.page || params.page} of {Math.max(meta?.total_pages || 1, 1)}
            </span>
            <button
              className="icon-button"
              disabled={!meta || params.page >= meta.total_pages}
              onClick={() => updateParams({ page: params.page + 1 })}
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
      {editor ? <Editor item={editor} onClose={() => setEditor(null)} /> : null}
      {deleteTarget ? (
        <ConfirmDelete
          item={deleteTarget}
          pending={deleteMutation.isPending}
          onCancel={() => setDeleteTarget(null)}
          onConfirm={remove}
        />
      ) : null}
    </div>
  )
}
function Editor({ item, onClose }: { item: TestDBItem | 'new'; onClose: () => void }) {
  const isNew = item === 'new'
  const [description, setDescription] = useState(isNew ? '' : item.desc_test || '')
  const [error, setError] = useState('')
  const createMutation = useCreateTestDB()
  const updateMutation = useUpdateTestDB()
  const { showToast } = useToast()
  const pending = createMutation.isPending || updateMutation.isPending
  async function submit(event: FormEvent) {
    event.preventDefault()
    setError('')
    try {
      const payload = { desc_test: description.trim() || null }
      const result = isNew
        ? await createMutation.mutateAsync(payload)
        : await updateMutation.mutateAsync({ testId: item.test_id, payload })
      showToast(result.message || (isNew ? 'Record created.' : 'Record updated.'))
      await queryClient.invalidateQueries({ queryKey: testDBKeys.all })
      onClose()
    } catch (err) {
      setError(getApiErrorMessage(err, 'Could not save the record.'))
    }
  }
  return (
    <Modal title={isNew ? 'Create record' : 'Edit record'} onClose={onClose}>
      <form onSubmit={submit} className="space-y-5">
        <Field label="Description">
          <Textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Example text (optional)"
            autoFocus
          />
        </Field>
        <InlineError>{error}</InlineError>
        <div className="flex justify-end gap-2">
          <button type="button" className="btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button className="btn-primary" disabled={pending}>
            {pending ? 'Saving…' : isNew ? 'Create record' : 'Save changes'}
          </button>
        </div>
      </form>
    </Modal>
  )
}
function ConfirmDelete({
  item,
  pending,
  onCancel,
  onConfirm,
}: {
  item: TestDBItem
  pending: boolean
  onCancel: () => void
  onConfirm: () => void
}) {
  return (
    <Modal title="Delete record?" onClose={onCancel}>
      <p className="text-sm leading-6 text-slate-600">
        This will permanently delete <span className="font-mono text-slate-800">{item.test_id}</span>.
      </p>
      <div className="mt-6 flex justify-end gap-2">
        <button className="btn-secondary" onClick={onCancel}>
          Cancel
        </button>
        <button className="btn-danger" disabled={pending} onClick={onConfirm}>
          {pending ? 'Deleting…' : 'Delete record'}
        </button>
      </div>
    </Modal>
  )
}
function Modal({
  title,
  children,
  onClose,
}: {
  title: string
  children: React.ReactNode
  onClose: () => void
}) {
  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-slate-900/40 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="panel w-full max-w-lg p-6 shadow-2xl"
      >
        <div className="mb-5 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
          <button className="icon-button" onClick={onClose}>
            <X className="h-4 w-4" />
          </button>
        </div>
        {children}
      </section>
    </div>
  )
}
function State({ message, error }: { message: string; error?: boolean }) {
  return (
    <div
      className={`m-4 rounded-xl border p-8 text-center text-sm ${error ? 'border-rose-200 bg-rose-50 text-rose-700' : 'border-slate-200 text-slate-500'}`}
    >
      {message}
    </div>
  )
}
function EmptyState({ onCreate }: { onCreate: () => void }) {
  return (
    <div className="m-4 flex flex-col items-center rounded-xl border border-dashed border-slate-300 bg-slate-50/50 p-10 text-center">
      <Database className="h-7 w-7 text-slate-400" />
      <p className="mt-3 font-medium text-slate-700">No records yet</p>
      <p className="mt-1 text-sm text-slate-500">Create a record to verify the database flow.</p>
      <button className="btn-secondary mt-5" onClick={onCreate}>
        <Plus className="h-4 w-4" />
        Create record
      </button>
    </div>
  )
}

function FormattedDate({ value }: { value?: string | null }) {
  if (!value) return null

  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return <span title={value}>{value}</span>

  return (
    <time dateTime={value} title={date.toLocaleString()}>
      {new Intl.DateTimeFormat('id-ID', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }).format(date)}
    </time>
  )
}
