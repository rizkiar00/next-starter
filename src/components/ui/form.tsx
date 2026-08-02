import { forwardRef, type InputHTMLAttributes, type ReactNode, type TextareaHTMLAttributes } from 'react'

export function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-slate-300">{label}</span>
      {children}
      {error ? <span className="mt-1.5 block text-sm text-rose-400">{error}</span> : null}
    </label>
  )
}

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => <input ref={ref} {...props} className={`input ${className || ''}`} />,
)
Input.displayName = 'Input'

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea ref={ref} {...props} className={`input min-h-28 resize-y ${className || ''}`} />
  ),
)
Textarea.displayName = 'Textarea'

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
