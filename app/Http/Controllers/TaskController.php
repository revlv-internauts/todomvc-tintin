<?php

namespace App\Http\Controllers;
use App\Models\Task;
use Illuminate\Http\Request;
use Inertia\Inertia;

class TaskController extends Controller
{
    public function index()
    {
        return Inertia::render('welcome', [
        ]);
    }

    public function store(Request $request)
    {
        $request->validate(['title' => 'required']);
        return Task::create([
            'title' => $request->title,
            'completed' => false,
        ]);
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

