import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { api, unwrapApi } from '../lib/api'
import { setToken } from '../lib/auth-token'
import { ArrowRight, ShieldCheck } from 'lucide-react'

const schema = z.object({
  username: z.string().min(1, 'Username is required'),
  password: z.string().min(1, 'Password is required'),
})

type FormValues = z.infer<typeof schema>

export function LoginPage() {
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) })

  async function onSubmit(values: FormValues) {
    setIsSubmitting(true)
    setError('')
    try {
      const response = await unwrapApi<{ access_token: string; token_type: string; expires_in: number }>(
        api.post('/auth/login', values),
      )
      setToken(response.access_token)
      navigate('/dashboard')
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Unable to login right now.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-950/90 px-4 py-10 text-slate-100">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 lg:flex-row lg:items-center">
        <div className="flex-1 space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/80 px-3 py-1 text-sm text-slate-300">
            <ShieldCheck className="h-4 w-4" />
            Rizki Starter Console
          </div>
          <h1 className="text-4xl font-semibold sm:text-5xl">Admin console for your starter API</h1>
          <p className="max-w-xl text-lg text-slate-400">
            Sign in to test authentication, verify email, reset passwords, and manage Test DB records.
          </p>
        </div>

        <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900/90 p-6 shadow-2xl shadow-slate-950/50">
          <h2 className="text-2xl font-semibold">Welcome back</h2>
          <p className="mt-2 text-sm text-slate-400">Use your starter API credentials to continue.</p>

          <form className="mt-6 space-y-4" onSubmit={handleSubmit(onSubmit)}>
            <div>
              <label className="mb-1 block text-sm text-slate-300">Username</label>
              <input
                {...register('username')}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none ring-0"
                placeholder="rizki"
              />
              {errors.username && <p className="mt-1 text-sm text-rose-400">{errors.username.message}</p>}
            </div>

            <div>
              <label className="mb-1 block text-sm text-slate-300">Password</label>
              <input
                type="password"
                {...register('password')}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none ring-0"
                placeholder="••••••••"
              />
              {errors.password && <p className="mt-1 text-sm text-rose-400">{errors.password.message}</p>}
            </div>

            {error ? <div className="rounded-lg border border-rose-700 bg-rose-950/60 p-3 text-sm text-rose-300">{error}</div> : null}

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-cyan-500 px-4 py-2 font-medium text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? 'Signing in...' : 'Sign in'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-sm text-slate-400">
            <Link to="/register" className="hover:text-white">
              Create account
            </Link>
            <Link to="/forgot-password" className="hover:text-white">
              Forgot password?
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
