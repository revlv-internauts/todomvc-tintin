import React from 'react'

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
    <div className="max-w-md mx-auto text-white p-4">
      <h1 className="text-xl font-bold mb-2">Your Tasks</h1>
      <p className="mb-4 text-sm text-gray-400">Fetched from Database</p>

      <ul>
        {tasks.map(task => (
          <li key={task.id} className="flex items-center justify-between mb-2">
            <div className="flex items-center">
              <input
                type="checkbox"
                checked={!!task.completed_at}
                readOnly
                className="mr-2"
              />
              <span className={task.completed_at ? 'line-through text-gray-500' : ''}>
                {task.task}
              </span>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-4 text-sm text-gray-400 flex justify-between border-t pt-2">
        <span>Completed {completed}</span>
        <span>Pending {pending}</span>
        <span>Total {tasks.length}</span>
      </div>
    </div>
  )
}
