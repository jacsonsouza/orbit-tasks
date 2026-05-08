<?php

namespace App\Http\Resources\Task;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class TaskResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'description' => $this->description,
            'due_date' => $this->due_date,
            'due_date_formatted' => $this->formatDueDate(),
            'status' => $this->status,
            'priority' => $this->priority,
        ];
    }

    protected function formatDueDate()
    {
        if (!$this->due_date) return null;

        $date = $this->due_date;

        if ($date->isToday()) {
            return "Hoje, " . $date->format('H:i');
        }

        if ($date->isTomorrow()) {
            return "Amanhã, " . $date->format('H:i');
        }

        return $date->diffForHumans();
    }
}
