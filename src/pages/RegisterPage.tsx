import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import { Field, InlineError, Input } from '../components/ui/form'
import { registerUser } from '../features/auth/api'
import { AuthShell } from '../features/auth/components/auth-shell'
import { getApiErrorMessage } from '../lib/api'

const schema = z.object({
  full_name: z.string().trim().min(1, 'Full name is required.'),
  username: z.string().trim().min(1, 'Username is required.'),
  email: z.string().trim().email('Enter a valid email.'),
  password: z.string().min(8, 'Password must be at least 8 characters.'),
})
type Values = z.infer<typeof schema>
export function RegisterPage() {
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Values>({ resolver: zodResolver(schema) })
  async function onSubmit(values: Values) {
    setError('')
    try {
      await registerUser(values)
      navigate(`/verify-email?email=${encodeURIComponent(values.email)}`, {
        replace: true,
        state: { registered: true },
      })
    } catch (err) {
      setError(getApiErrorMessage(err, 'Registration failed.'))
    }
  }
  return (
    <AuthShell
      title="Create your account"
      description="Register first, then verify the six-digit code sent to your email."
    >
      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <Field label="Full name" error={errors.full_name?.message}>
          <Input autoComplete="name" {...register('full_name')} />
        </Field>
        <Field label="Username" error={errors.username?.message}>
          <Input autoComplete="username" {...register('username')} />
        </Field>
        <Field label="Email" error={errors.email?.message}>
          <Input type="email" autoComplete="email" {...register('email')} />
        </Field>
        <Field label="Password" error={errors.password?.message}>
          <Input
            type="password"
            autoComplete="new-password"
            placeholder="At least 8 characters"
            {...register('password')}
          />
        </Field>
        <InlineError>{error}</InlineError>
        <button className="btn-primary w-full" disabled={isSubmitting}>
          {isSubmitting ? 'Creating account…' : 'Create account'}
        </button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-600">
        Already registered?{' '}
        <Link className="link" to="/login">
          Sign in
        </Link>
      </p>
    </AuthShell>
  )
}
