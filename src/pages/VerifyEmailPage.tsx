import { zodResolver } from '@hookform/resolvers/zod'
import { MailCheck } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { z } from 'zod'
import { Field, InlineError, Input } from '../components/ui/form'
import { resendVerification, verifyEmail } from '../features/auth/api'
import { AuthShell } from '../features/auth/components/auth-shell'
import { getApiErrorMessage } from '../lib/api'
import { useToast } from '../components/ui/toast'

const schema = z.object({
  email: z.string().email('Enter a valid email.'),
  code: z.string().regex(/^\d{6}$/, 'Code must contain exactly 6 digits.'),
})
type Values = z.infer<typeof schema>
export function VerifyEmailPage() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const location = useLocation()
  const { showToast } = useToast()
  const [error, setError] = useState('')
  const [cooldown, setCooldown] = useState(0)
  const [resending, setResending] = useState(false)
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { email: params.get('email') || '', code: '' },
  })
  useEffect(() => {
    if (!cooldown) return
    const timer = window.setInterval(() => setCooldown((value) => Math.max(0, value - 1)), 1000)
    return () => window.clearInterval(timer)
  }, [cooldown])
  async function onSubmit(values: Values) {
    setError('')
    try {
      const response = await verifyEmail(values)
      showToast(response.message || 'Email verified. You can now sign in.')
      navigate('/login', { replace: true })
    } catch (err) {
      setError(getApiErrorMessage(err, 'Verification failed.'))
    }
  }
  async function resend() {
    const email = getValues('email')
    if (!z.string().email().safeParse(email).success) {
      setError('Enter a valid email before requesting another code.')
      return
    }
    setResending(true)
    setError('')
    try {
      const response = await resendVerification(email)
      setCooldown(60)
      showToast(response.message || 'A new verification code has been requested.')
    } catch (err) {
      setError(getApiErrorMessage(err, 'Could not resend the code.'))
    } finally {
      setResending(false)
    }
  }
  return (
    <AuthShell title="Verify your email" description="Enter the six-digit code sent to your inbox.">
      {(location.state as { registered?: boolean } | null)?.registered ? (
        <div className="mb-5 flex gap-3 rounded-xl border border-cyan-500/20 bg-cyan-500/10 p-3 text-sm text-cyan-100">
          <MailCheck className="h-5 w-5 shrink-0" />
          Account created. Check your email for the verification code.
        </div>
      ) : null}
      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <Field label="Email" error={errors.email?.message}>
          <Input type="email" autoComplete="email" {...register('email')} />
        </Field>
        <Field label="Verification code" error={errors.code?.message}>
          <Input
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            placeholder="482193"
            {...register('code')}
          />
        </Field>
        <InlineError>{error}</InlineError>
        <button className="btn-primary w-full" disabled={isSubmitting}>
          {isSubmitting ? 'Verifying…' : 'Verify email'}
        </button>
      </form>
      <div className="mt-5 flex items-center justify-between text-sm">
        <Link className="link" to="/login">
          Back to sign in
        </Link>
        <button
          className="link disabled:cursor-not-allowed disabled:text-slate-600"
          onClick={resend}
          disabled={resending || cooldown > 0}
        >
          {resending ? 'Sending…' : cooldown ? `Resend in ${cooldown}s` : 'Resend code'}
        </button>
      </div>
    </AuthShell>
  )
}
