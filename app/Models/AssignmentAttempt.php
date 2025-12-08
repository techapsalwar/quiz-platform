<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class AssignmentAttempt extends Model
{
    use HasFactory;

    protected $fillable = [
        'assignment_id',
        'user_id',
        'score',
        'total_points',
        'time_taken',
        'responses',
        'started_at',
        'completed_at',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'responses' => 'array',
            'started_at' => 'datetime',
            'completed_at' => 'datetime',
        ];
    }

    /**
     * Check if the attempt is completed.
     */
    public function isCompleted(): bool
    {
        return $this->completed_at !== null;
    }

    /**
     * Get the percentage score.
     */
    public function getPercentageAttribute(): ?float
    {
        if ($this->total_points === null || $this->total_points === 0) {
            return null;
        }

        return round(($this->score / $this->total_points) * 100, 1);
    }

    // Relationships

    public function assignment()
    {
        return $this->belongsTo(Assignment::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
