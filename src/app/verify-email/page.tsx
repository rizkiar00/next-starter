import type { Metadata } from 'next'
import { firstParam, type SearchParams } from '../../features/auth/redirect'
import { VerifyEmailForm } from '../../features/auth/components/verify-email-form'

export const metadata: Metadata = { title: 'Verify email' }

export default async function VerifyEmailPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams
  return (
    <VerifyEmailForm email={firstParam(params.email)} registered={firstParam(params.registered) === '1'} />
  )
}
