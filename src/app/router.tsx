import { createBrowserRouter, Navigate } from 'react-router-dom'
import { AppLayout } from '../components/layout/app-layout'
import { DashboardPage } from '../pages/DashboardPage'
import { ForgotPasswordPage } from '../pages/ForgotPasswordPage'
import { LoginPage } from '../pages/LoginPage'
import { ProfilePage } from '../pages/ProfilePage'
import { RegisterPage } from '../pages/RegisterPage'
import { ResetPasswordPage } from '../pages/ResetPasswordPage'
import { VerifyEmailPage } from '../pages/VerifyEmailPage'

// Every page is public. The dashboard works for guests and signed-in users;
// sign-in and registration have their own pages.
export const router = createBrowserRouter([
  { path: '/login', element: <LoginPage /> },
  { path: '/profile', element: <ProfilePage /> },
  { path: '/register', element: <RegisterPage /> },
  { path: '/verify-email', element: <VerifyEmailPage /> },
  { path: '/forgot-password', element: <ForgotPasswordPage /> },
  { path: '/reset-password', element: <ResetPasswordPage /> },
  {
    element: <AppLayout />,
    children: [{ path: '/dashboard', element: <DashboardPage /> }],
  },
  { path: '/test-db', element: <Navigate to="/dashboard#demo" replace /> },
  { path: '*', element: <Navigate to="/dashboard" replace /> },
])
