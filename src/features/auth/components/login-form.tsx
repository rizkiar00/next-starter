'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Field, InlineError, Input } from '../../../components/ui/form'
import { getApiErrorMessage } from '../../../lib/api'
import { queryClient } from '../../../lib/query-client'
import { login } from '../api'
import { safeNextPath } from '../redirect'
import { AuthShell } from './auth-shell'

const schema = z.object({
  username: z.string().trim().min(1, 'Username is required.'),
  password: z.string().min(8, 'Password must be at least 8 characters.'),
})
type Values = z.infer<typeof schema>

export function LoginForm({ next }: { next?: string }) {
  const [error, setError] = useState('')
  const router = useRouter()
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Values>({ resolver: zodResolver(schema), defaultValues: { username: '', password: '' } })
  async function onSubmit(values: Values) {
    setError('')
    try {
      // The backend sets the HttpOnly session cookie; the token in the body is for API clients.
      await login(values)
      queryClient.clear()
      router.replace(safeNextPath(next))
    } catch (err) {
      setError(getApiErrorMessage(err, 'Unable to sign in.'))
    }
  }
  return (
    <AuthShell
      title="Sign in"
      description="Signed in, you can delete records, keep private ones and make more changes to the demo."
    >
      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <Field label="Username" error={errors.username?.message}>
          <Input autoComplete="username" placeholder="Enter your username" {...register('username')} />
        </Field>
        <Field label="Password" error={errors.password?.message}>
          <Input
            type="password"
            autoComplete="current-password"
            placeholder="Enter your password"
            {...register('password')}
          />
        </Field>
        <InlineError>{error}</InlineError>
        <button className="btn-primary w-full" disabled={isSubmitting}>
          {isSubmitting ? 'Signing in…' : 'Sign in'}
        </button>
      </form>
      <div className="mt-6 flex justify-between text-sm">
        <Link className="link" href="/register">
          Create account
        </Link>
        <Link className="link" href="/forgot-password">
          Forgot password?
        </Link>
      </div>
    </AuthShell>
  )
}
