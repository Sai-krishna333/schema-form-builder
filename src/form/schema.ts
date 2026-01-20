export type VisibilityCondition = {
  fieldId: string
  equals: unknown
}

export type BaseField = {
  id: string
  label: string
  required?: boolean
  visibleWhen?: VisibilityCondition
}

export type TextField = BaseField & {
  type: 'text'
}

export type CheckboxField = BaseField & {
  type: 'checkbox'
}

export type SelectField = BaseField & {
  type: 'select'
  options: string[]
}

export type Field = TextField | CheckboxField | SelectField

export type FormSchema = {
  fields: Field[]
}
