import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { api } from '../lib/api'
import { ArrowLeft } from 'lucide-react'

const schema = z.object({
  email: z.string().email('Enter a valid email'),
  code: z.string().min(1, 'Verification code is required'),
})

type FormValues = z.infer<typeof schema>

export function VerifyEmailPage() {
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) })

  async function onSubmit(values: FormValues) {
    setIsSubmitting(true)
    setError('')
    setSuccess('')
    try {
      await api.post('/auth/verify-email', values)
      setSuccess('Email verified. You can now log in.')
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Verification failed.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-10 text-slate-100">
      <div className="mx-auto max-w-xl rounded-2xl border border-slate-800 bg-slate-900/90 p-6 shadow-2xl">
        <Link to="/login" className="mb-4 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white">
          <ArrowLeft className="h-4 w-4" />
          Back to login
        </Link>

        <h2 className="text-2xl font-semibold">Verify your email</h2>
        <p className="mt-2 text-sm text-slate-400">Enter the code sent to your email after registration.</p>

        <form className="mt-6 space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <div>
            <label className="mb-1 block text-sm text-slate-300">Email</label>
            <input {...register('email')} className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2" />
            {errors.email && <p className="mt-1 text-sm text-rose-400">{errors.email.message}</p>}
          </div>
          <div>
            <label className="mb-1 block text-sm text-slate-300">Verification code</label>
            <input {...register('code')} className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2" />
            {errors.code && <p className="mt-1 text-sm text-rose-400">{errors.code.message}</p>}
          </div>

          {error ? <div className="rounded-lg border border-rose-700 bg-rose-950/60 p-3 text-sm text-rose-300">{error}</div> : null}
          {success ? <div className="rounded-lg border border-emerald-700 bg-emerald-950/60 p-3 text-sm text-emerald-300">{success}</div> : null}

          <button type="submit" disabled={isSubmitting} className="w-full rounded-lg bg-cyan-500 px-4 py-2 font-medium text-slate-950 hover:bg-cyan-400 disabled:opacity-70">
            {isSubmitting ? 'Verifying...' : 'Verify email'}
          </button>
        </form>
      </div>
    </div>
  )
}
