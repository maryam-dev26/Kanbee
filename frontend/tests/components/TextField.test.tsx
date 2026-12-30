import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import TextField from '../../src/components/ui/TextField'

test('shows the error and links it to the input',() => {
  render(
    <TextField id="title" label="Title" value="" onChange={() => {}} error="Title is required" />,
  )

  const input = screen.getByLabelText('Title')

  expect(input).toHaveAttribute('aria-invalid', 'true')
  expect(input).toHaveAccessibleDescription('Title is required')
})

test('calls onChange when the user types', async () => {
  const user = userEvent.setup()
  const handleChange = vi.fn()
  render(<TextField id="title" label="Title" value="" onChange={handleChange} />)

  await user.type(screen.getByLabelText('Title'), 'a')

  expect(handleChange).toHaveBeenCalledTimes(1)
})