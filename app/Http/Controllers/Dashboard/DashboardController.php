<?php

namespace App\Http\Controllers\Dashboard;

use App\Http\Controllers\Controller;
use App\Http\Resources\Task\TaskResource;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(Request $request): Response
    {
        $tasks = $request->user()->tasks()->get();

        return Inertia::render('Dashboard/Index', [
            'tasks' => TaskResource::collection($tasks),
        ]);
    }
}
