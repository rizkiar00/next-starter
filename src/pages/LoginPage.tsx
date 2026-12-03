import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowRight, ExternalLink, Github, UserRound } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import { AuthShell } from '../features/auth/components/auth-shell'
import { login } from '../features/auth/api'
import { Field, InlineError, Input } from '../components/ui/form'
import { getApiErrorMessage } from '../lib/api'
import { setToken } from '../lib/auth-token'
import { queryClient } from '../lib/query-client'

const schema = z.object({
  username: z.string().trim().min(1, 'Username is required.'),
  password: z.string().min(8, 'Password must be at least 8 characters.'),
})
type Values = z.infer<typeof schema>

export function LoginPage() {
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const location = useLocation()
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Values>({ resolver: zodResolver(schema), defaultValues: { username: '', password: '' } })
  async function onSubmit(values: Values) {
    setError('')
    try {
      const response = await login(values)
      setToken(response.data.access_token, response.data.expires_in)
      await queryClient.invalidateQueries()
      const from = (location.state as { from?: string } | null)?.from
      navigate(from?.startsWith('/') ? from : '/dashboard', { replace: true })
    } catch (err) {
      setError(getApiErrorMessage(err, 'Unable to sign in.'))
    }
  }
  return (
    <AuthShell
      title="Welcome back"
      description="Sign in to explore and manage the Rizki Starter API from one lightweight console."
    >
      <div className="mb-6 rounded-xl border border-slate-200 bg-slate-50 p-4">
        <p className="text-sm leading-6 text-slate-600">
          This website is a frontend dashboard for testing authentication flows, checking the current user,
          and managing Test DB records through the Go backend API.
        </p>
        <a
          className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-cyan-700 transition hover:text-cyan-600"
          href="https://github.com/rizkiar00/next-starter"
          target="_blank"
          rel="noreferrer"
        >
          <Github className="h-4 w-4" />
          Frontend repository
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
        <Link
          className="ml-5 mt-3 inline-flex items-center gap-2 text-sm font-medium text-cyan-700 transition hover:text-cyan-600"
          to="/profile"
        >
          <UserRound className="h-4 w-4" />
          Developer profile
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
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
          <ArrowRight className="h-4 w-4" />
        </button>
      </form>
      <div className="mt-6 flex justify-between text-sm">
        <Link className="link" to="/register">
          Create account
        </Link>
        <Link className="link" to="/forgot-password">
          Forgot password?
        </Link>
      </div>
    </AuthShell>
  )
}
