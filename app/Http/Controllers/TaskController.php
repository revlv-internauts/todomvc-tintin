<?php

namespace App\Http\Controllers;
use App\Models\Task;
use Illuminate\Http\Request;
use Inertia\Inertia;

class TaskController extends Controller
{
    public function index()
    {
        return Inertia::render('tasks/index', [
            'tasks'=> Task::all(),
        ]);
    }
    public function showList() // e.g., /show route
    {
        return Inertia::render('show', [
            'tasks' => Task::all(),
        ]);
    }
    public function store(Request $request)
    {
         $request->validate([
        'task' => 'required|string|max:255',
    ]);

    $task = Task::create([
        'task' => $request->task,
        'completed_at' => null,
    ]);

    return response()->json($task, 201);
        
    }

    public function update(Request $request, Task $task)
    {
        $task->update(['completed' => $request->completed]);
        return $task;
    }
    public function destroy(Task $task)
    {
        $task->delete();
        return response()->json(['message' => 'Task deleted']);
    }
}

