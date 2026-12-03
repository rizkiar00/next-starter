import { QueryClientProvider } from '@tanstack/react-query'
import { fireEvent, render, screen, within } from '@testing-library/react'
import axios from 'axios'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { ToastProvider } from '../../../components/ui/toast'
import { queryClient } from '../../../lib/query-client'
import type { AuthUser } from '../../auth/types'
import { createTestDB, getTestDBList } from '../api'
import type { TestDBItem } from '../types'
import { TestDBSection } from './test-db-section'

vi.mock('../api', () => ({
  getTestDBList: vi.fn(),
  createTestDB: vi.fn(),
  updateTestDB: vi.fn(),
  deleteTestDB: vi.fn(),
}))

const getTestDBListMock = vi.mocked(getTestDBList)
const createTestDBMock = vi.mocked(createTestDB)

const alice: AuthUser = { user_id: 'u-1', username: 'alice', role: 'user' }

function row(overrides: Partial<TestDBItem>): TestDBItem {
  return {
    test_id: '11111111-1111-1111-1111-111111111111',
    desc_test: 'Hello',
    created_by: null,
    created_at: '2026-12-03T10:00:00Z',
    updated_by: null,
    updated_at: null,
    updated_by_hidden: false,
    can_delete: false,
    ...overrides,
  }
}

function list(items: TestDBItem[]) {
  return {
    items,
    meta: {
      page: 1,
      limit: 10,
      total: items.length,
      total_pages: 1,
      order_by: 'created_at',
      order_dir: 'desc' as const,
    },
  }
}

function renderSection(user: AuthUser | null) {
  return render(
    <QueryClientProvider client={queryClient}>
      <ToastProvider>
        <MemoryRouter>
          <TestDBSection user={user} />
        </MemoryRouter>
      </ToastProvider>
    </QueryClientProvider>,
  )
}

describe('TestDBSection', () => {
  beforeEach(() => {
    queryClient.clear()
    getTestDBListMock.mockReset()
    createTestDBMock.mockReset()
  })

  it('explains guest access and the benefits of signing in, without numbers', async () => {
    getTestDBListMock.mockResolvedValue(list([row({})]))
    renderSection(null)

    expect(await screen.findByText('You are browsing as a guest')).toBeInTheDocument()
    expect(screen.getByText('delete guest records and your own')).toBeInTheDocument()
    expect(screen.getByText('keep private records that only you can see')).toBeInTheDocument()
    expect(screen.getByText('get a much bigger change limit')).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: /sign in/i }).length).toBeGreaterThan(0)
    const notice = screen.getByText('You are browsing as a guest').parentElement!
    expect(notice.textContent).not.toMatch(/\d/)
    expect(screen.queryByRole('button', { name: 'My records' })).not.toBeInTheDocument()
  })

  it('labels authors and only offers delete where the API allows it', async () => {
    getTestDBListMock.mockResolvedValue(
      list([
        row({ test_id: 'a', desc_test: 'Guest row', created_by: null, can_delete: false }),
        row({ test_id: 'b', desc_test: 'My row', created_by: 'alice', can_delete: true }),
      ]),
    )
    renderSection(alice)

    const guestRow = (await screen.findByText('Guest row')).closest('tr')!
    const myRow = screen.getByText('My row').closest('tr')!
    expect(within(guestRow).getByText('Guest')).toBeInTheDocument()
    expect(within(myRow).getByText('alice')).toBeInTheDocument()
    expect(within(guestRow).queryByRole('button', { name: 'Delete record' })).not.toBeInTheDocument()
    expect(within(myRow).getByRole('button', { name: 'Delete record' })).toBeInTheDocument()
    expect(within(guestRow).getByRole('button', { name: 'Edit record' })).toBeInTheDocument()
  })

  it('shows "Member" when another user edited a guest row', async () => {
    getTestDBListMock.mockResolvedValue(
      list([
        row({
          test_id: 'a',
          desc_test: 'Edited by a member',
          updated_at: '2026-12-03T11:00:00Z',
          updated_by: null,
          updated_by_hidden: true,
        }),
        row({ test_id: 'b', desc_test: 'Edited by a guest', updated_at: '2026-12-03T11:00:00Z' }),
      ]),
    )
    renderSection(null)

    const memberRow = (await screen.findByText('Edited by a member')).closest('tr')!
    const guestRow = screen.getByText('Edited by a guest').closest('tr')!
    expect(within(memberRow).getByText('Member')).toBeInTheDocument()
    expect(within(guestRow).getAllByText('Guest')).toHaveLength(2)
  })

  it('lets signed-in users filter to their own records', async () => {
    getTestDBListMock.mockResolvedValue(list([]))
    renderSection(alice)

    fireEvent.click(await screen.findByRole('button', { name: 'My records' }))

    await screen.findByText('You have no records yet')
    expect(getTestDBListMock).toHaveBeenLastCalledWith(expect.objectContaining({ mine: true }))
  })

  it('blocks blank and too-long descriptions before calling the API', async () => {
    getTestDBListMock.mockResolvedValue(list([]))
    renderSection(null)

    fireEvent.click(await screen.findByRole('button', { name: 'New record' }))
    const dialog = screen.getByRole('dialog')
    const textarea = within(dialog).getByRole('textbox')

    fireEvent.change(textarea, { target: { value: '   ' } })
    fireEvent.click(within(dialog).getByRole('button', { name: 'Create record' }))
    expect(within(dialog).getByText('Description is required.')).toBeInTheDocument()

    fireEvent.change(textarea, { target: { value: 'a'.repeat(256) } })
    expect(within(dialog).getByText('256/255')).toBeInTheDocument()
    expect(within(dialog).getByText(/255 characters or fewer/)).toBeInTheDocument()
    expect(createTestDBMock).not.toHaveBeenCalled()
  })

  it('offers sign-in when a guest reaches the change limit', async () => {
    getTestDBListMock.mockResolvedValue(list([]))
    createTestDBMock.mockRejectedValue(
      new axios.AxiosError('Too many', 'ERR_BAD_REQUEST', undefined, undefined, {
        data: { code: 'ERR_GUEST_LIMIT', message: 'Guest change limit reached.' },
        status: 429,
        statusText: '',
        headers: {},
        config: { headers: {} as never },
      }),
    )
    renderSection(null)

    fireEvent.click(await screen.findByRole('button', { name: 'New record' }))
    const dialog = screen.getByRole('dialog')
    fireEvent.change(within(dialog).getByRole('textbox'), { target: { value: 'Hi there' } })
    fireEvent.click(within(dialog).getByRole('button', { name: 'Create record' }))

    const alert = await within(dialog).findByRole('alert')
    expect(alert).toHaveTextContent('Guest change limit reached.')
    expect(within(alert).getByRole('link', { name: /sign in/i })).toBeInTheDocument()
    expect(within(alert).getByRole('link', { name: /create account/i })).toBeInTheDocument()
  })
})
