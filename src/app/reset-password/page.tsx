import type { Metadata } from 'next'
import { firstParam, type SearchParams } from '../../features/auth/redirect'
import { ResetPasswordForm } from '../../features/auth/components/reset-password-form'

export const metadata: Metadata = { title: 'Reset password' }

export default async function ResetPasswordPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams
  return (
    <ResetPasswordForm email={firstParam(params.email)} requested={firstParam(params.requested) === '1'} />
  )
}
