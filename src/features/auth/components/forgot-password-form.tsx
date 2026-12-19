'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Field, InlineError, Input } from '../../../components/ui/form'
import { forgotPassword } from '../api'
import { AuthShell } from './auth-shell'
import { getApiErrorMessage } from '../../../lib/api'

const schema = z.object({ email: z.string().email('Enter a valid email.') })
type Values = z.infer<typeof schema>
export function ForgotPasswordForm() {
  const [error, setError] = useState('')
  const router = useRouter()
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Values>({ resolver: zodResolver(schema) })
  async function onSubmit({ email }: Values) {
    setError('')
    try {
      await forgotPassword(email)
      router.push(`/reset-password?email=${encodeURIComponent(email)}&requested=1`)
    } catch (err) {
      setError(getApiErrorMessage(err, 'Could not request a password reset.'))
    }
  }
  return (
    <AuthShell
      title="Forgot your password?"
      description="Enter your email. If it belongs to an account, the API will send a reset code."
    >
      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <Field label="Email" error={errors.email?.message}>
          <Input type="email" autoComplete="email" {...register('email')} />
        </Field>
        <InlineError>{error}</InlineError>
        <button className="btn-primary w-full" disabled={isSubmitting}>
          {isSubmitting ? 'Requesting…' : 'Send reset code'}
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
