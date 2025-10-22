import { Form, useForm } from '@inertiajs/react'
import { AlignCenter } from 'lucide-react'

export default function Index() {
  const { data, setData, reset } = useForm({ task: '' })

  return (
    <div className="max-w-md mx-auto p-6">
      <h1>TODO MVC</h1>
      <Form
        method="post"
        action="/tasks"
        onSuccess={() => {
          reset()
          location.href = 'tasks/show' // Redirect to /show after saving
        }}
      >
        <input
          type="text"
          name="task"
          value={data.task}
          onChange={(e) => setData('task', e.target.value)}
          placeholder="Enter a task"
          className="w-full p-3 mt-5 border rounded text-black"
        />
      </Form>
    </div>
  )
}
