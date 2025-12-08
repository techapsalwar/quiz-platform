<?php

namespace App\Http\Controllers;

use App\Models\Assignment;
use App\Models\AssignmentAttempt;
use App\Models\Quiz;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AssignmentController extends Controller
{
    /**
     * Create a new assignment for a quiz.
     */
    public function store(Request $request, Quiz $quiz)
    {
        $this->authorize('update', $quiz);

        $validated = $request->validate([
            'title' => 'nullable|string|max:255',
            'deadline' => 'nullable|date|after:now',
            'max_attempts' => 'nullable|integer|min:1|max:10',
            'show_answers_after' => 'nullable|boolean',
        ]);

        $assignment = $quiz->assignments()->create([
            'creator_id' => $request->user()->id,
            'title' => $validated['title'] ?? $quiz->title,
            'deadline' => $validated['deadline'] ?? null,
            'max_attempts' => $validated['max_attempts'] ?? 1,
            'show_answers_after' => $validated['show_answers_after'] ?? true,
        ]);

        return redirect()->route('assignments.manage', $assignment)
            ->with('success', 'Assignment created! Share the link with your participants.');
    }

    /**
     * Show the assignment creation/configuration form.
     */
    public function create(Quiz $quiz)
    {
        $this->authorize('update', $quiz);

        return Inertia::render('Assignment/Create', [
            'quiz' => $quiz,
        ]);
    }

    /**
     * Show the assignment management page (for the creator).
     */
    public function manage(Assignment $assignment)
    {
        $this->authorize('update', $assignment->quiz);

        $assignment->load(['quiz', 'attempts.user']);

        return Inertia::render('Assignment/Manage', [
            'assignment' => $assignment,
            'shareableUrl' => $assignment->shareable_url,
            'attempts' => $assignment->attempts()->with('user')->latest()->get(),
        ]);
    }

    /**
     * Update assignment settings.
     */
    public function update(Request $request, Assignment $assignment)
    {
        $this->authorize('update', $assignment->quiz);

        $validated = $request->validate([
            'title' => 'nullable|string|max:255',
            'deadline' => 'nullable|date',
            'max_attempts' => 'nullable|integer|min:1|max:10',
            'show_answers_after' => 'nullable|boolean',
            'is_active' => 'nullable|boolean',
        ]);

        $assignment->update($validated);

        return back()->with('success', 'Assignment updated successfully!');
    }

    /**
     * Delete an assignment.
     */
    public function destroy(Assignment $assignment)
    {
        $this->authorize('update', $assignment->quiz);

        $assignment->delete();

        return redirect()->route('dashboard')->with('success', 'Assignment deleted.');
    }

    /**
     * Public page to access an assignment via code.
     */
    public function show(string $code)
    {
        $assignment = Assignment::where('code', $code)
            ->with(['quiz.questions', 'quiz.creator'])
            ->firstOrFail();

        // Check if assignment is available
        if (! $assignment->is_active) {
            return Inertia::render('Assignment/Unavailable', [
                'reason' => 'inactive',
                'message' => 'This assignment is no longer active.',
            ]);
        }

        if ($assignment->isExpired()) {
            return Inertia::render('Assignment/Unavailable', [
                'reason' => 'expired',
                'message' => 'This assignment has expired.',
                'deadline' => $assignment->deadline,
            ]);
        }

        // If user is logged in, check if they can attempt
        $user = auth()->user();
        $existingAttempts = [];
        $canAttempt = true;

        if ($user) {
            $existingAttempts = $assignment->attemptsForUser($user)->get();
            $canAttempt = $assignment->canUserAttempt($user);
        }

        return Inertia::render('Assignment/Show', [
            'assignment' => $assignment,
            'quiz' => $assignment->quiz,
            'canAttempt' => $canAttempt,
            'existingAttempts' => $existingAttempts,
            'maxAttempts' => $assignment->max_attempts,
            'isAuthenticated' => (bool) $user,
        ]);
    }

    /**
     * Start an assignment attempt.
     */
    public function startAttempt(Request $request, Assignment $assignment)
    {
        $user = $request->user();

        if (! $assignment->canUserAttempt($user)) {
            return back()->with('error', 'You cannot attempt this assignment.');
        }

        // Create a new attempt
        $attempt = $assignment->attempts()->create([
            'user_id' => $user->id,
            'started_at' => now(),
        ]);

        return redirect()->route('assignments.take', [
            'assignment' => $assignment,
            'attempt' => $attempt,
        ]);
    }

    /**
     * Take the assignment (show questions).
     */
    public function take(Assignment $assignment, AssignmentAttempt $attempt)
    {
        // Verify the attempt belongs to the user
        if ($attempt->user_id !== auth()->id()) {
            abort(403);
        }

        // Check if already completed
        if ($attempt->isCompleted()) {
            return redirect()->route('assignments.result', [
                'assignment' => $assignment,
                'attempt' => $attempt,
            ]);
        }

        $assignment->load('quiz.questions');

        return Inertia::render('Assignment/Take', [
            'assignment' => $assignment,
            'attempt' => $attempt,
            'quiz' => $assignment->quiz,
        ]);
    }

    /**
     * Submit assignment responses.
     */
    public function submit(Request $request, Assignment $assignment, AssignmentAttempt $attempt)
    {
        // Verify the attempt belongs to the user
        if ($attempt->user_id !== auth()->id()) {
            abort(403);
        }

        // Check if already completed
        if ($attempt->isCompleted()) {
            return redirect()->route('assignments.result', [
                'assignment' => $assignment,
                'attempt' => $attempt,
            ]);
        }

        $validated = $request->validate([
            'responses' => 'required|array',
            'responses.*.question_id' => 'required|integer',
            'responses.*.answer' => 'nullable',
            'time_taken' => 'nullable|integer',
        ]);

        // Calculate score
        $quiz = $assignment->quiz->load('questions');
        $score = 0;
        $totalPoints = 0;

        foreach ($quiz->questions as $question) {
            $totalPoints += $question->points;

            $response = collect($validated['responses'])
                ->firstWhere('question_id', $question->id);

            if ($response) {
                $userAnswer = is_array($response['answer'])
                    ? $response['answer']
                    : [$response['answer']];

                $correctAnswer = $question->correct_answer;

                // Check if answers match
                sort($userAnswer);
                sort($correctAnswer);

                if ($userAnswer === $correctAnswer) {
                    $score += $question->points;
                }
            }
        }

        // Update the attempt
        $attempt->update([
            'score' => $score,
            'total_points' => $totalPoints,
            'time_taken' => $validated['time_taken'] ?? null,
            'responses' => $validated['responses'],
            'completed_at' => now(),
        ]);

        return redirect()->route('assignments.result', [
            'assignment' => $assignment,
            'attempt' => $attempt,
        ]);
    }

    /**
     * Show the result of an attempt.
     */
    public function result(Assignment $assignment, AssignmentAttempt $attempt)
    {
        // Verify the attempt belongs to the user or the assignment creator
        if ($attempt->user_id !== auth()->id() && $assignment->creator_id !== auth()->id()) {
            abort(403);
        }

        $assignment->load('quiz.questions');

        return Inertia::render('Assignment/Result', [
            'assignment' => $assignment,
            'attempt' => $attempt,
            'quiz' => $assignment->quiz,
            'showAnswers' => $assignment->show_answers_after,
        ]);
    }

    /**
     * List all assignments for a quiz.
     */
    public function index(Quiz $quiz)
    {
        $this->authorize('update', $quiz);

        $assignments = $quiz->assignments()
            ->withCount('attempts')
            ->latest()
            ->get();

        return Inertia::render('Assignment/Index', [
            'quiz' => $quiz,
            'assignments' => $assignments,
        ]);
    }
}
