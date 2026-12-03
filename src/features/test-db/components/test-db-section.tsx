import {
  ChevronLeft,
  ChevronRight,
  Database,
  LogIn,
  Pencil,
  Plus,
  RefreshCw,
  Trash2,
  UserPlus,
  X,
} from 'lucide-react'
import { useState, type FormEvent, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Field, Textarea } from '../../../components/ui/form'
import { useToast } from '../../../components/ui/toast'
import { getApiErrorCode, getApiErrorMessage, getApiStatus } from '../../../lib/api'
import { queryClient } from '../../../lib/query-client'
import { authKeys } from '../../auth/hooks'
import type { AuthUser } from '../../auth/types'
import { testDBKeys, useCreateTestDB, useDeleteTestDB, useTestDBList, useUpdateTestDB } from '../hooks'
import { MAX_DESC_LENGTH, type TestDBItem, type TestDBListParams } from '../types'
import { countCharacters, validateDescription } from '../validation'

const GUEST_LIMIT_CODE = 'ERR_GUEST_LIMIT'

const initialParams: TestDBListParams = { page: 1, limit: 10, order_by: 'created_at', order_dir: 'desc' }

// A 401 on a write means the session ended (expired or logged out elsewhere).
// The backend already cleared the cookie, so refresh who we are.
function refreshSessionOn401(error: unknown) {
  if (getApiStatus(error) === 401) void queryClient.invalidateQueries({ queryKey: authKeys.me })
}

export function TestDBSection({ user }: { user: AuthUser | null }) {
  const [params, setParams] = useState(initialParams)
  const [editor, setEditor] = useState<TestDBItem | 'new' | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<TestDBItem | null>(null)
  const signedIn = Boolean(user)
  const effectiveParams = { ...params, mine: signedIn && params.mine ? true : undefined }
  const query = useTestDBList(effectiveParams)
  const { showToast } = useToast()
  const deleteMutation = useDeleteTestDB()

  function updateParams(patch: Partial<TestDBListParams>) {
    setParams((current) => ({ ...current, ...patch }))
  }

  async function remove() {
    if (!deleteTarget) return
    try {
      await deleteMutation.mutateAsync(deleteTarget.test_id)
      showToast('Record deleted.')
      setDeleteTarget(null)
      await queryClient.invalidateQueries({ queryKey: testDBKeys.all })
    } catch (error) {
      refreshSessionOn401(error)
      showToast(getApiErrorMessage(error, 'Could not delete the record.'), 'error')
    }
  }

  const meta = query.data?.meta
  return (
    <section id="demo" className="scroll-mt-24 space-y-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow">Live demo</p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">Try the Test DB</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
            A real table behind the Go API. Guest records are shared with every visitor; records you add while
            signed in are yours alone.
          </p>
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

      <AccessNotice user={user} />

      <div className="panel overflow-hidden">
        <div className="flex flex-wrap items-center gap-3 border-b border-slate-200 p-4">
          {signedIn ? (
            <div className="inline-flex rounded-lg border border-slate-300 p-0.5 text-sm" role="group">
              <FilterButton active={!params.mine} onClick={() => updateParams({ mine: false, page: 1 })}>
                All records
              </FilterButton>
              <FilterButton
                active={Boolean(params.mine)}
                onClick={() => updateParams({ mine: true, page: 1 })}
              >
                My records
              </FilterButton>
            </div>
          ) : null}
          <label className="text-sm text-slate-600">
            Sort by{' '}
            <select
              className="select ml-2"
              value={params.order_by}
              onChange={(event) =>
                updateParams({ order_by: event.target.value as TestDBListParams['order_by'], page: 1 })
              }
            >
              <option value="created_at">Created</option>
              <option value="updated_at">Updated</option>
              <option value="desc_test">Description</option>
              <option value="test_id">ID</option>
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
              <option value="desc">Descending</option>
              <option value="asc">Ascending</option>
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
            </select>
          </label>
        </div>
        {query.isLoading ? (
          <State message="Loading records…" />
        ) : query.isError ? (
          <State message={getApiErrorMessage(query.error, 'Could not load records.')} error />
        ) : !query.data?.items.length ? (
          <EmptyState mine={signedIn && Boolean(params.mine)} onCreate={() => setEditor('new')} />
        ) : (
          <div className="overflow-x-auto">
            <table>
              <thead>
                <tr>
                  <th>Description</th>
                  <th>Created by</th>
                  <th>Created at</th>
                  <th>Updated by</th>
                  <th>Updated at</th>
                  <th>ID</th>
                  <th className="w-28 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {query.data.items.map((item) => (
                  <tr key={item.test_id}>
                    <td className="max-w-md break-words">{item.desc_test}</td>
                    <td className="text-sm">
                      <Author name={item.created_by} />
                    </td>
                    <td className="whitespace-nowrap text-sm text-slate-600">
                      <FormattedDate value={item.created_at} />
                    </td>
                    <td className="text-sm">
                      {item.updated_at ? (
                        <Author name={item.updated_by} member={item.updated_by_hidden} />
                      ) : null}
                    </td>
                    <td className="whitespace-nowrap text-sm text-slate-600">
                      <FormattedDate value={item.updated_at} />
                    </td>
                    <td className="font-mono text-xs text-slate-400" title={item.test_id}>
                      {item.test_id.slice(0, 8)}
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
                        {item.can_delete ? (
                          <button
                            className="icon-button text-rose-400 hover:bg-rose-500/10"
                            onClick={() => setDeleteTarget(item)}
                            aria-label="Delete record"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        ) : null}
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
              aria-label="Previous page"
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
              aria-label="Next page"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
      {editor ? <Editor item={editor} onClose={() => setEditor(null)} /> : null}
      {deleteTarget ? (
        <ConfirmDelete
          pending={deleteMutation.isPending}
          onCancel={() => setDeleteTarget(null)}
          onConfirm={remove}
        />
      ) : null}
    </section>
  )
}

// Explains what guests can do and why signing in is worth it. Deliberately
// vague about numbers: the limits can change without touching the frontend.
function AccessNotice({ user }: { user: AuthUser | null }) {
  if (user) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm leading-6 text-emerald-900">
        <p>
          Signed in as <span className="font-semibold">{user.username}</span>. You see guest records and your
          own; your records are hidden from guests and other users. You can edit and delete both, have a
          bigger change limit, and can switch to <span className="font-semibold">My records</span> to see only
          yours.
        </p>
      </div>
    )
  }

  return (
    <div className="rounded-2xl border border-cyan-200 bg-cyan-50/70 p-5 text-sm leading-6 text-slate-700">
      <p className="font-semibold text-slate-900">You are browsing as a guest</p>
      <p className="mt-1">
        No account needed: you can add records and edit any guest record, with a small change limit. Guest
        records are shared with every visitor and cleared automatically after about a month.
      </p>
      <p className="mt-3 font-semibold text-slate-900">Sign in or create a free account to:</p>
      <ul className="mt-1 list-disc space-y-0.5 pl-5">
        <li>delete guest records and your own</li>
        <li>get a much bigger change limit</li>
        <li>keep private records that only you can see</li>
        <li>filter the table to only your records</li>
        <li>keep your records permanently</li>
      </ul>
      <SignInLinks className="mt-4" />
    </div>
  )
}

function SignInLinks({ className = '' }: { className?: string }) {
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      <Link to="/login" state={{ from: '/dashboard' }} className="btn-primary">
        <LogIn className="h-4 w-4" />
        Sign in
      </Link>
      <Link to="/register" className="btn-secondary">
        <UserPlus className="h-4 w-4" />
        Create account
      </Link>
    </div>
  )
}

function FilterButton({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: ReactNode
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`rounded-md px-3 py-1 transition ${active ? 'bg-cyan-600 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
    >
      {children}
    </button>
  )
}

// A username, or "Member" when another signed-in user's name is hidden from
// this visitor, or "Guest". All three read the same; only the name is muted.
function Author({ name, member = false }: { name: string | null; member?: boolean }) {
  if (name) return <span className="text-slate-700">{name}</span>
  return <span className="text-slate-400">{member ? 'Member' : 'Guest'}</span>
}

function Editor({ item, onClose }: { item: TestDBItem | 'new'; onClose: () => void }) {
  const isNew = item === 'new'
  const [description, setDescription] = useState(isNew ? '' : item.desc_test)
  const [touched, setTouched] = useState(false)
  const [error, setError] = useState('')
  const [guestLimit, setGuestLimit] = useState(false)
  const createMutation = useCreateTestDB()
  const updateMutation = useUpdateTestDB()
  const { showToast } = useToast()
  const pending = createMutation.isPending || updateMutation.isPending
  const validation = validateDescription(description)
  const length = countCharacters(description.trim())

  async function submit(event: FormEvent) {
    event.preventDefault()
    setTouched(true)
    setError('')
    setGuestLimit(false)
    if (validation) return
    try {
      const payload = { desc_test: description.trim() }
      if (isNew) await createMutation.mutateAsync(payload)
      else await updateMutation.mutateAsync({ testId: item.test_id, payload })
      showToast(isNew ? 'Record created.' : 'Record updated.')
      await queryClient.invalidateQueries({ queryKey: testDBKeys.all })
      onClose()
    } catch (err) {
      refreshSessionOn401(err)
      setGuestLimit(getApiErrorCode(err) === GUEST_LIMIT_CODE)
      setError(getApiErrorMessage(err, 'Could not save the record.'))
    }
  }

  return (
    <Modal title={isNew ? 'Create record' : 'Edit record'} onClose={onClose}>
      <form onSubmit={submit} className="space-y-5" noValidate>
        <Field label="Description" error={touched ? validation : undefined}>
          <Textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            onBlur={() => setTouched(true)}
            placeholder="Write anything, for example: Hello from Jakarta!"
            aria-invalid={touched && Boolean(validation)}
            autoFocus
          />
        </Field>
        <p
          className={`-mt-3 text-right text-xs ${length > MAX_DESC_LENGTH ? 'text-rose-500' : 'text-slate-400'}`}
        >
          {length}/{MAX_DESC_LENGTH}
        </p>
        {error ? (
          <div
            role="alert"
            className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
          >
            <p>{error}</p>
            {guestLimit ? <SignInLinks className="mt-3" /> : null}
          </div>
        ) : null}
        <div className="flex justify-end gap-2">
          <button type="button" className="btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button className="btn-primary" disabled={pending || (touched && Boolean(validation))}>
            {pending ? 'Saving…' : isNew ? 'Create record' : 'Save changes'}
          </button>
        </div>
      </form>
    </Modal>
  )
}

function ConfirmDelete({
  pending,
  onCancel,
  onConfirm,
}: {
  pending: boolean
  onCancel: () => void
  onConfirm: () => void
}) {
  return (
    <Modal title="Delete record?" onClose={onCancel}>
      <p className="text-sm leading-6 text-slate-600">
        The record will be removed from the table for everyone.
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

function Modal({ title, children, onClose }: { title: string; children: ReactNode; onClose: () => void }) {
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
          <button className="icon-button" onClick={onClose} aria-label="Close">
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

function EmptyState({ mine, onCreate }: { mine: boolean; onCreate: () => void }) {
  return (
    <div className="m-4 flex flex-col items-center rounded-xl border border-dashed border-slate-300 bg-slate-50/50 p-10 text-center">
      <Database className="h-7 w-7 text-slate-400" />
      <p className="mt-3 font-medium text-slate-700">{mine ? 'You have no records yet' : 'No records yet'}</p>
      <p className="mt-1 text-sm text-slate-500">Be the first to add one.</p>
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
      {new Intl.DateTimeFormat('id-ID', { dateStyle: 'medium', timeStyle: 'short' }).format(date)}
    </time>
  )
}
