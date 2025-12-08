<?php

namespace App\Services;

use App\Models\Assignment;
use App\Models\QuizSession;

class CodeLookupService
{
    /**
     * Look up a code and determine if it's a live quiz session or assignment.
     *
     * @return array{type: string, model: QuizSession|Assignment|null, error: string|null}
     */
    public function lookup(string $code): array
    {
        $code = strtoupper(trim($code));

        if (empty($code)) {
            return [
                'type' => 'error',
                'model' => null,
                'error' => 'Please enter a code to join.',
            ];
        }

        // First, check for live quiz session (6-character codes typically)
        $session = QuizSession::where('access_code', $code)->first();

        if ($session) {
            return $this->validateSession($session);
        }

        // Next, check for assignment (8-character codes typically)
        $assignment = Assignment::where('code', $code)->first();

        if ($assignment) {
            return $this->validateAssignment($assignment);
        }

        // Code not found
        return [
            'type' => 'error',
            'model' => null,
            'error' => 'Invalid code. Please check and try again.',
        ];
    }

    /**
     * Validate a quiz session for joining.
     */
    protected function validateSession(QuizSession $session): array
    {
        // Check session status
        if ($session->status === 'completed') {
            return [
                'type' => 'error',
                'model' => $session,
                'error' => 'This quiz session has already ended.',
            ];
        }

        if (! in_array($session->status, ['waiting', 'active'])) {
            return [
                'type' => 'error',
                'model' => $session,
                'error' => 'This quiz session is not available for joining.',
            ];
        }

        return [
            'type' => 'session',
            'model' => $session,
            'error' => null,
        ];
    }

    /**
     * Validate an assignment for starting.
     */
    protected function validateAssignment(Assignment $assignment): array
    {
        // Check if assignment is active
        if (! $assignment->is_active) {
            return [
                'type' => 'error',
                'model' => $assignment,
                'error' => 'This assignment is no longer available.',
            ];
        }

        // Check deadline
        if ($assignment->deadline && $assignment->deadline->isPast()) {
            return [
                'type' => 'error',
                'model' => $assignment,
                'error' => 'This assignment has expired.',
            ];
        }

        return [
            'type' => 'assignment',
            'model' => $assignment,
            'error' => null,
        ];
    }
}
