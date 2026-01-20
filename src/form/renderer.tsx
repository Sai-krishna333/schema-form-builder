import { useEffect, useRef, useState } from 'react'
import type { FormSchema, Field } from './schema'
import { validateField } from './validator'
import { saveForm, loadForm } from './autosave'

export function FormRenderer({ schema }: { schema: FormSchema }) {
  const [values, setValues] = useState<Record<string, unknown>>({})
  const [errors, setErrors] = useState<Record<string, string>>({})

  const hydratedRef = useRef(false)
  const fieldRefs = useRef<Record<string, HTMLInputElement | HTMLSelectElement | null>>({})

  // Load autosave
  useEffect(() => {
    const saved = loadForm()
    if (saved) {
      setValues(saved.values)
    }
    hydratedRef.current = true
  }, [])

  // Focus first error
  useEffect(() => {
    const firstError = Object.keys(errors).find(k => errors[k])
    if (firstError) {
      fieldRefs.current[firstError]?.focus()
    }
  }, [errors])

  function isVisible(field: Field): boolean {
    if (!field.visibleWhen) return true
    return values[field.visibleWhen.fieldId] === field.visibleWhen.equals
  }

  async function onChange(field: Field, value: unknown) {
    setValues(prev => {
      const next = { ...prev, [field.id]: value }
      if (hydratedRef.current) {
        saveForm(next)
      }
      return next
    })

    const error = await validateField(field, value)
    setErrors(prev => ({ ...prev, [field.id]: error ?? '' }))
  }

  function renderField(field: Field) {
    if (!isVisible(field)) return null

    const error = errors[field.id]
    const id = `field-${field.id}`

    if (field.type === 'text') {
      return (
        <div key={field.id} className="flex flex-col gap-1">
          <label htmlFor={id} className="font-medium">
            {field.label}
          </label>

          <input
  id={id}
  ref={el => {
    fieldRefs.current[field.id] = el
  }}
  className="border rounded px-3 py-2 focus:outline-none focus:ring"
  value={(values[field.id] as string) ?? ''}
  onChange={e => onChange(field, e.target.value)}
  aria-invalid={Boolean(error)}
  aria-describedby={error ? `${id}-error` : undefined}
/>


          {error && (
            <span id={`${id}-error`} role="alert" className="text-red-600">
              {error}
            </span>
          )}
        </div>
      )
    }

    if (field.type === 'checkbox') {
      return (
        <div key={field.id} className="flex items-center gap-2">
          <input
  id={id}
  type="checkbox"
  ref={el => {
    fieldRefs.current[field.id] = el
  }}
  checked={Boolean(values[field.id])}
  onChange={e => onChange(field, e.target.checked)}
/>

          <label htmlFor={id}>{field.label}</label>
        </div>
      )
    }

    if (field.type === 'select') {
      return (
        <div key={field.id} className="flex flex-col gap-1">
          <label htmlFor={id}>{field.label}</label>

          <select
            id={id}
            ref={el => {
               fieldRefs.current[field.id] = el
            }}
            className="border rounded px-3 py-2"
            value={(values[field.id] as string) ?? ''}
            onChange={e => onChange(field, e.target.value)}
            aria-invalid={Boolean(error)}
          >
            <option value="">Select</option>
            {field.options.map(opt => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>

          {error && (
            <span role="alert" className="text-red-600">
              {error}
            </span>
          )}
        </div>
      )
    }

    return null
  }

  return (
    <form className="flex flex-col gap-4" aria-live="polite">
      {schema.fields.map(renderField)}
    </form>
  )
}
