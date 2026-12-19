import type { Metadata } from 'next'
import { LoginForm } from '../../features/auth/components/login-form'
import { firstParam, type SearchParams } from '../../features/auth/redirect'

export const metadata: Metadata = { title: 'Sign in' }

export default async function LoginPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams
  return <LoginForm next={firstParam(params.next)} />
}
