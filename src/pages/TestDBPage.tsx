import { useEffect, useMemo, useState } from 'react'
import { api } from '../lib/api'
import { Plus, Pencil, Trash2, RefreshCcw } from 'lucide-react'

type TestItem = {
  id?: number
  desc_test?: string
  created_at?: string
  updated_at?: string
}

type ApiListResponse<T> = {
  code: string
  message: string
  data: T[]
  meta?: { page?: number; per_page?: number; total?: number }
}

export function TestDBPage() {
  const [items, setItems] = useState<TestItem[]>([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState({ desc_test: '' })
  const [editingId, setEditingId] = useState<number | null>(null)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  async function loadItems() {
    try {
      setLoading(true)
      const response = await api.get<ApiListResponse<TestItem>>('/test_db')
      const payload = response.data?.data ?? []
      setItems(Array.isArray(payload) ? payload : [])
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Failed to load Test DB items.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadItems()
  }, [])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setSuccess('')
    try {
      if (editingId) {
        await api.put(`/test_db/${editingId}`, form)
        setSuccess('Item updated.')
      } else {
        await api.post('/test_db', form)
        setSuccess('Item created.')
      }
      setForm({ desc_test: '' })
      setEditingId(null)
      await loadItems()
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Request failed.')
    }
  }

  async function handleEdit(item: TestItem) {
    setEditingId(item.id ?? null)
    setForm({ desc_test: item.desc_test || '' })
  }

  async function handleDelete(id?: number) {
    if (!id) return
    try {
      await api.delete(`/test_db/${id}`)
      setSuccess('Item deleted.')
      await loadItems()
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Delete failed.')
    }
  }

  const summary = useMemo(() => `${items.length} record${items.length === 1 ? '' : 's'}`, [items.length])

  return (
    <div className="min-h-screen bg-slate-950 p-6 text-slate-100">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm text-slate-400">Private CRUD area</p>
            <h1 className="text-3xl font-semibold">Test DB</h1>
          </div>
          <button onClick={() => loadItems()} className="flex items-center gap-2 rounded-lg border border-slate-700 px-3 py-2 text-sm text-slate-300 hover:bg-slate-800">
            <RefreshCcw className="h-4 w-4" />
            Refresh
          </button>
        </div>

        <div className="grid gap-6 lg:grid-cols-[360px,1fr]">
          <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
            <div className="mb-4 flex items-center gap-2">
              {editingId ? <Pencil className="h-4 w-4 text-cyan-400" /> : <Plus className="h-4 w-4 text-cyan-400" />}
              <h2 className="text-lg font-semibold">{editingId ? 'Edit item' : 'Create item'}</h2>
            </div>

            <label className="mb-2 block text-sm text-slate-300">Description</label>
            <textarea
              value={form.desc_test}
              onChange={(e) => setForm({ desc_test: e.target.value })}
              className="min-h-32 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2"
              placeholder="Example text"
            />

            {error ? <div className="mt-4 rounded-lg border border-rose-700 bg-rose-950/60 p-3 text-sm text-rose-300">{error}</div> : null}
            {success ? <div className="mt-4 rounded-lg border border-emerald-700 bg-emerald-950/60 p-3 text-sm text-emerald-300">{success}</div> : null}

            <button type="submit" className="mt-4 w-full rounded-lg bg-cyan-500 px-4 py-2 font-medium text-slate-950 hover:bg-cyan-400">
              {editingId ? 'Update item' : 'Create item'}
            </button>
            {editingId ? (
              <button type="button" onClick={() => { setEditingId(null); setForm({ desc_test: '' }) }} className="mt-2 w-full rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-300">
                Cancel edit
              </button>
            ) : null}
          </form>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold">Records</h2>
                <p className="text-sm text-slate-400">{summary}</p>
              </div>
            </div>

            {loading ? (
              <div className="rounded-xl border border-slate-800 bg-slate-950/40 p-4 text-sm text-slate-400">Loading records...</div>
            ) : items.length === 0 ? (
              <div className="rounded-xl border border-slate-800 bg-slate-950/40 p-4 text-sm text-slate-400">No records yet. Create one to get started.</div>
            ) : (
              <div className="overflow-hidden rounded-xl border border-slate-800">
                <table className="min-w-full divide-y divide-slate-800 text-sm">
                  <thead className="bg-slate-950/70 text-left text-slate-400">
                    <tr>
                      <th className="px-3 py-3">ID</th>
                      <th className="px-3 py-3">Description</th>
                      <th className="px-3 py-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 bg-slate-900/50">
                    {items.map((item) => (
                      <tr key={item.id ?? Math.random()}>
                        <td className="px-3 py-3">{item.id ?? '-'}</td>
                        <td className="px-3 py-3">{item.desc_test || '—'}</td>
                        <td className="px-3 py-3">
                          <div className="flex gap-2">
                            <button onClick={() => handleEdit(item)} className="rounded-lg border border-slate-700 p-2 text-slate-300 hover:bg-slate-800">
                              <Pencil className="h-4 w-4" />
                            </button>
                            <button onClick={() => handleDelete(item.id)} className="rounded-lg border border-rose-700/40 p-2 text-rose-300 hover:bg-rose-950/40">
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
          </div>
        </div>
      </div>
    </div>
  )
}
