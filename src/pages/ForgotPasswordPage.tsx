import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import { Field, InlineError, Input } from '../components/ui/form'
import { forgotPassword } from '../features/auth/api'
import { AuthShell } from '../features/auth/components/auth-shell'
import { getApiErrorMessage } from '../lib/api'

const schema = z.object({ email: z.string().email('Enter a valid email.') })
type Values = z.infer<typeof schema>
export function ForgotPasswordPage() {
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Values>({ resolver: zodResolver(schema) })
  async function onSubmit({ email }: Values) {
    setError('')
    try {
      await forgotPassword(email)
      navigate(`/reset-password?email=${encodeURIComponent(email)}`, { state: { requested: true } })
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
        <Link className="link" to="/login">
          Back to sign in
        </Link>
      </p>
    </AuthShell>
  )
}
