import { FormRenderer } from '../form/renderer'
import type { FormSchema } from '../form/schema'

export default {
  title: 'Form/SchemaDriven',
}

const schema: FormSchema = {
  fields: [
    { id: 'username', label: 'Username', type: 'text', required: true },
    { id: 'subscribe', label: 'Subscribe', type: 'checkbox' },
    {
      id: 'plan',
      label: 'Plan',
      type: 'select',
      options: ['Free', 'Pro'],
      visibleWhen: { fieldId: 'subscribe', equals: true },
    },
  ],
}

export const Default = () => <FormRenderer schema={schema} />
