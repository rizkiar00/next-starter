import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { useForm } from 'react-hook-form'
import { describe, expect, it, vi } from 'vitest'
import { Input, Textarea } from './form'

type Values = { name: string; description: string }

function TestForm({ onSubmit }: { onSubmit: (values: Values) => void }) {
  const { register, handleSubmit } = useForm<Values>()
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Input aria-label="Name" {...register('name', { required: true })} />
      <Textarea aria-label="Description" {...register('description')} />
      <button type="submit">Submit</button>
    </form>
  )
}

describe('form controls', () => {
  it('forwards React Hook Form refs and submits entered values', async () => {
    const onSubmit = vi.fn()
    render(<TestForm onSubmit={onSubmit} />)

    fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Rizki' } })
    fireEvent.change(screen.getByLabelText('Description'), { target: { value: 'Example' } })
    fireEvent.click(screen.getByRole('button', { name: 'Submit' }))

    await waitFor(() =>
      expect(onSubmit).toHaveBeenCalledWith({ name: 'Rizki', description: 'Example' }, expect.anything()),
    )
  })
})
