import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import axios from 'axios'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { getCurrentUser } from '../../features/auth/api'
import { ProtectedRoute } from './protected-route'

vi.mock('../../features/auth/api', () => ({ getCurrentUser: vi.fn() }))
vi.mock('./app-layout', () => ({ AppLayout: () => <p>Console</p> }))

const getCurrentUserMock = vi.mocked(getCurrentUser)

function renderAt(path: string) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return render(
    <QueryClientProvider client={client}>
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route path="/login" element={<p>Login page</p>} />
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={null} />
          </Route>
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>,
  )
}

function httpError(status: number) {
  return new axios.AxiosError('Request failed', 'ERR_BAD_REQUEST', undefined, undefined, {
    data: {},
    status,
    statusText: '',
    headers: {},
    config: { headers: {} as never },
  })
}

describe('ProtectedRoute', () => {
  beforeEach(() => {
    getCurrentUserMock.mockReset()
  })

  it('shows the console when the session cookie is valid', async () => {
    getCurrentUserMock.mockResolvedValue({ user_id: 'u-1', username: 'rizki', role: 'user' })
    renderAt('/dashboard')
    expect(await screen.findByText('Console')).toBeInTheDocument()
  })

  it('redirects to login when the API reports no session', async () => {
    getCurrentUserMock.mockRejectedValue(httpError(401))
    renderAt('/dashboard')
    expect(await screen.findByText('Login page')).toBeInTheDocument()
  })

  it('offers a retry instead of logging out when the API is unreachable', async () => {
    getCurrentUserMock.mockRejectedValue(new axios.AxiosError('Network Error'))
    renderAt('/dashboard')
    expect(await screen.findByRole('button', { name: 'Try again' })).toBeInTheDocument()
  })
})
