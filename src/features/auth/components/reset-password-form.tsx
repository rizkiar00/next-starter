'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { KeyRound } from 'lucide-react'
import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Field, InlineError, Input } from '../../../components/ui/form'
import { resetPassword } from '../api'
import { AuthShell } from './auth-shell'
import { getApiErrorMessage } from '../../../lib/api'
import { useToast } from '../../../components/ui/toast'

const schema = z.object({
  email: z.string().email('Enter a valid email.'),
  code: z.string().regex(/^\d{6}$/, 'Code must contain exactly 6 digits.'),
  new_password: z.string().min(8, 'Password must be at least 8 characters.'),
})
type Values = z.infer<typeof schema>
export function ResetPasswordForm({
  email = '',
  requested = false,
}: {
  email?: string
  requested?: boolean
}) {
  const router = useRouter()
  const { showToast } = useToast()
  const [error, setError] = useState('')
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { email, code: '', new_password: '' },
  })
  async function onSubmit(values: Values) {
    setError('')
    try {
      const response = await resetPassword(values)
      showToast(response.message || 'Password reset. Sign in with your new password.')
      router.replace('/login')
    } catch (err) {
      setError(getApiErrorMessage(err, 'Could not reset your password.'))
    }
  }
  return (
    <AuthShell
      title="Reset your password"
      description="Use the six-digit code from your email and choose a new password."
    >
      {requested ? (
        <div className="mb-5 flex gap-3 rounded-xl border border-cyan-200 bg-cyan-50 p-3 text-sm text-cyan-800">
          <KeyRound className="h-5 w-5 shrink-0" />
          If the email is registered, a reset code has been sent.
        </div>
      ) : null}
      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <Field label="Email" error={errors.email?.message}>
          <Input type="email" {...register('email')} />
        </Field>
        <Field label="Reset code" error={errors.code?.message}>
          <Input inputMode="numeric" maxLength={6} autoComplete="one-time-code" {...register('code')} />
        </Field>
        <Field label="New password" error={errors.new_password?.message}>
          <Input type="password" autoComplete="new-password" {...register('new_password')} />
        </Field>
        <InlineError>{error}</InlineError>
        <button className="btn-primary w-full" disabled={isSubmitting}>
          {isSubmitting ? 'Resetting…' : 'Reset password'}
        </button>
      </form>
      <p className="mt-6 text-center text-sm">
        <Link className="link" href="/login">
          Back to sign in
        </Link>
      </p>
    </AuthShell>
  )
}
