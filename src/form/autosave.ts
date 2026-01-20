export type AutosaveState = {
  values: Record<string, unknown>
  updatedAt: number
}

const STORAGE_KEY = 'schema-form-autosave'

export function saveForm(values: Record<string, unknown>) {
  const payload: AutosaveState = {
    values,
    updatedAt: Date.now(),
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
}

export function loadForm(): AutosaveState | null {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return null

  try {
    return JSON.parse(raw) as AutosaveState
  } catch {
    return null
  }
}

export function clearForm() {
  localStorage.removeItem(STORAGE_KEY)
}
