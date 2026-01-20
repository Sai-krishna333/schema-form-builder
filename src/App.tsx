import { FormRenderer } from './form/renderer'
import type { FormSchema } from './form/schema'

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

export default function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded shadow w-96">
        <h1 className="text-xl font-semibold mb-4">
          Schema-Driven Form
        </h1>
        <FormRenderer schema={schema} />
      </div>
    </div>
  )
}
