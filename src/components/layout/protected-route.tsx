import { Navigate, useLocation } from 'react-router-dom'
import { getToken } from '../../lib/auth-token'
import { AppLayout } from './app-layout'

export function ProtectedRoute() {
  const location = useLocation()
  return getToken() ? <AppLayout /> : <Navigate to="/login" replace state={{ from: location.pathname }} />
}
