import { test, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { FormRenderer } from '../form/renderer'

test('required field shows error', async () => {
  render(
    <FormRenderer
      schema={{ fields: [{ id: 'name', label: 'Name', type: 'text', required: true }] }}
    />
  )

  const input = screen.getByLabelText('Name')
  input.focus()
  input.blur()

  expect(await screen.findByRole('alert')).toBeTruthy()
})
