<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Assignment extends Model
{
    use HasFactory;

    protected $fillable = [
        'quiz_id',
        'creator_id',
        'code',
        'title',
        'deadline',
        'is_active',
        'max_attempts',
        'show_answers_after',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'deadline' => 'datetime',
            'is_active' => 'boolean',
            'show_answers_after' => 'boolean',
        ];
    }

    /**
     * Boot the model.
     */
    protected static function boot(): void
    {
        parent::boot();

        static::creating(function (Assignment $assignment) {
            if (empty($assignment->code)) {
                $assignment->code = self::generateUniqueCode();
            }
        });
    }

    /**
     * Generate a unique 6-character assignment code.
     */
    public static function generateUniqueCode(): string
    {
        do {
            $code = strtoupper(Str::random(6));
        } while (self::where('code', $code)->exists());

        return $code;
    }

    /**
     * Check if the assignment is expired.
     */
    public function isExpired(): bool
    {
        if (! $this->deadline) {
            return false;
        }

        return $this->deadline->isPast();
    }

    /**
     * Check if the assignment is available for taking.
     */
    public function isAvailable(): bool
    {
        return $this->is_active && ! $this->isExpired();
    }

    /**
     * Get the shareable URL.
     */
    public function getShareableUrlAttribute(): string
    {
        return url("/a/{$this->code}");
    }

    // Relationships

    public function quiz()
    {
        return $this->belongsTo(Quiz::class);
    }

    public function creator()
    {
        return $this->belongsTo(User::class, 'creator_id');
    }

    public function attempts()
    {
        return $this->hasMany(AssignmentAttempt::class);
    }

    /**
     * Get attempts for a specific user.
     */
    public function attemptsForUser(User $user)
    {
        return $this->attempts()->where('user_id', $user->id);
    }

    /**
     * Check if user can attempt this assignment.
     */
    public function canUserAttempt(User $user): bool
    {
        if (! $this->isAvailable()) {
            return false;
        }

        $attemptCount = $this->attemptsForUser($user)->count();

        return $attemptCount < $this->max_attempts;
    }
}
