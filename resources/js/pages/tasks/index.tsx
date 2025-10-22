import { useState } from 'react'
import { router } from '@inertiajs/react'

export default function Index() {
  const [taskInput, setTaskInput] = useState('')

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const trimmed = taskInput.trim()
      if (!trimmed) return

      // Optional: store task in localStorage/sessionStorage if needed
      localStorage.setItem('new_task', trimmed)

      // Redirect to /show
      router.visit('/show')
    }
  }

  return (
    <div className="max-w-md mx-auto text-white p-4">
      <h1 className="text-xl font-bold mb-2">Welcome</h1>
      <p className="mb-4 text-sm text-gray-400">Enter a task and press Enter to continue</p>

      <input
        type="text"
        placeholder="Enter a task..."
        className="w-full p-2 mb-4 border rounded text-black"
        value={taskInput}
        onChange={(e) => setTaskInput(e.target.value)}
        onKeyDown={handleKeyDown}
      />
    </div>
  )
}
