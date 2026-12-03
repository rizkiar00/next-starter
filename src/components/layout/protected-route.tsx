import axios from 'axios'
import { Navigate, useLocation } from 'react-router-dom'
import { useCurrentUser } from '../../features/auth/hooks'
import { AppLayout } from './app-layout'

// The session lives in an HttpOnly cookie that scripts cannot read, so the only
// way to know whether the user is signed in is to ask the API.
export function ProtectedRoute() {
  const location = useLocation()
  const { isPending, isError, error, refetch } = useCurrentUser()

  if (isPending) {
    return (
      <div className="grid min-h-screen place-items-center text-sm text-slate-400">Checking session…</div>
    )
  }

  if (isError) {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      return <Navigate to="/login" replace state={{ from: location.pathname }} />
    }
    return (
      <div className="grid min-h-screen place-items-center text-center text-sm text-slate-500">
        <div>
          <p>Could not reach the API to check your session.</p>
          <button className="btn-secondary mt-4" onClick={() => refetch()}>
            Try again
          </button>
        </div>
      </div>
    )
  }

  return <AppLayout />
}
