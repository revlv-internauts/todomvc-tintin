type Task = {
  id: number
  task: string
  completed_at: string | null
}

interface ShowProps {
  tasks: Task[]
}

export default function Show({ tasks }: ShowProps) {
  const completed = tasks.filter(t => t.completed_at).length
  const pending = tasks.length - completed

  return (
    <div className="max-w-md mx-auto text-white p-6">
      <h1 className="text-2xl font-bold mb-4">Task List</h1>

      {tasks.length === 0 ? (
        <p className="text-gray-400">No tasks yet. Add one!</p>
      ) : (
        <ul className="space-y-2">
          {tasks.map(task => (
            <li
              key={task.id}
              className="flex items-center gap-2 p-3 border rounded"
            >
              <input
                type="checkbox"
                checked={!!task.completed_at}
                readOnly
                className="w-5 h-5"
              />
              <span className={`flex-1 ${task.completed_at ? 'line-through text-gray-400' : ''}`}>
                {task.task}
              </span>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-6 text-sm text-gray-300 border-t pt-4">
        <p>✅ Completed: {completed}</p>
        <p>⏳ Pending: {pending}</p>
        <p>📋 Total: {tasks.length}</p>
      </div>
    </div>
  )
}
