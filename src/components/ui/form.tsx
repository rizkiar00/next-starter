import type { InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from 'react'

export function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-slate-300">{label}</span>
      {children}
      {error ? <span className="mt-1.5 block text-sm text-rose-400">{error}</span> : null}
    </label>
  )
}

export function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={`input ${props.className || ''}`} />
}

export function Textarea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={`input min-h-28 resize-y ${props.className || ''}`} />
}

export function InlineError({ children }: { children?: ReactNode }) {
  return children ? (
    <div
      role="alert"
      className="rounded-xl border border-rose-500/25 bg-rose-950/45 px-4 py-3 text-sm text-rose-200"
    >
      {children}
    </div>
  ) : null
}
