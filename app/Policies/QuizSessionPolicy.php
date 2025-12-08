<?php

namespace App\Policies;

use App\Models\QuizSession;
use App\Models\User;

class QuizSessionPolicy
{
    /**
     * Determine whether the user can view any models.
     */
    public function viewAny(User $user): bool
    {
        return true;
    }

    /**
     * Determine whether the user can view the model.
     */
    public function view(User $user, QuizSession $quizSession): bool
    {
        return $user->id === $quizSession->host_id || $user->role === 'admin' || $user->role === 'student';
    }

    /**
     * Determine whether the user can create models (Start a session).
     */
    public function create(User $user): bool
    {
        return in_array($user->role, ['teacher', 'admin', 'recruiter']);
    }

    /**
     * Determine whether the user can update the model (Control session).
     */
    public function update(User $user, QuizSession $quizSession): bool
    {
        return $user->id === $quizSession->host_id || $user->role === 'admin';
    }

    /**
     * Determine whether the user can delete the model.
     */
    public function delete(User $user, QuizSession $quizSession): bool
    {
        return $user->id === $quizSession->host_id || $user->role === 'admin';
    }

    /**
     * Determine whether the user can restore the model.
     */
    public function restore(User $user, QuizSession $quizSession): bool
    {
        return $user->role === 'admin';
    }

    /**
     * Determine whether the user can permanently delete the model.
     */
    public function forceDelete(User $user, QuizSession $quizSession): bool
    {
        return $user->role === 'admin';
    }
}
