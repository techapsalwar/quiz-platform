<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class QuizSession extends Model
{
    /** @use HasFactory<\Database\Factories\QuizSessionFactory> */
    use HasFactory;

    protected $fillable = [
        'quiz_id',
        'host_id',
        'access_code',
        'status',
        'started_at',
        'ended_at',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'started_at' => 'datetime',
            'ended_at' => 'datetime',
        ];
    }

    public function quiz()
    {
        return $this->belongsTo(Quiz::class);
    }

    public function host()
    {
        return $this->belongsTo(User::class, 'host_id');
    }

    public function responses()
    {
        return $this->hasMany(Response::class);
    }

    public function participants()
    {
        return $this->hasMany(QuizSessionParticipant::class);
    }

    public function users()
    {
        return $this->belongsToMany(User::class, 'quiz_session_participants')
            ->withPivot(['joined_at', 'left_at', 'total_score', 'correct_answers', 'total_answers'])
            ->withTimestamps();
    }
}
