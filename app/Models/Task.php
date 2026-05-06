<?php

namespace App\Models;

use App\Enums\TaskPriority;
use App\Enums\TaskStatus;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Override;

#[Fillable(['title', 'description', 'status', 'priority', 'due_date', 'scheduled_at', 'completed_at'])]
class Task extends Model
{
    #[Override]
    protected function casts()
    {
        return [
            'status' => TaskStatus::class,
            'priority' => TaskPriority::class,
            'description' => 'array',
            'due_date' => 'datetime',
            'scheduled_at' => 'datetime',
            'completed_at' => 'datetime',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
