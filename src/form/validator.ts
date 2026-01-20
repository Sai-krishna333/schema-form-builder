import type { Field } from './schema'

export async function validateField(
  field: Field,
  value: unknown
): Promise<string | null> {
  // Required validation
  if (field.required) {
    if (
      value === undefined ||
      value === null ||
      value === '' ||
      value === false
    ) {
      return `${field.label} is required`
    }
  }

  // Example async validation (simulated)
  if (field.id === 'username') {
    await new Promise(resolve => setTimeout(resolve, 300))
    if (value === 'admin') {
      return 'This username is already taken'
    }
  }

  return null
}
