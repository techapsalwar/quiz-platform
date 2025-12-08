<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable
{
    /** @use HasFactory<\Database\Factories\UserFactory> */
    use HasFactory, Notifiable;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'email',
        'password',
        'role',
        'avatar',
        'organization_id',
        'google_id',
        'github_id',
        'microsoft_id',
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }

    public function organization()
    {
        return $this->belongsTo(Organization::class);
    }

    public function quizzes()
    {
        return $this->hasMany(Quiz::class, 'creator_id');
    }

    public function quizSessions()
    {
        return $this->hasMany(QuizSession::class, 'host_id');
    }

    public function responses()
    {
        return $this->hasMany(Response::class);
    }

    public function assignments()
    {
        return $this->hasMany(Assignment::class, 'creator_id');
    }

    public function assignmentAttempts()
    {
        return $this->hasMany(AssignmentAttempt::class);
    }
}
