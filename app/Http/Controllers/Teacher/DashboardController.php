<?php

namespace App\Http\Controllers\Teacher;

use App\Http\Controllers\Controller;
use App\Models\Assignment;
use App\Models\Quiz;
use App\Models\Response;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;
use Inertia\Response as InertiaResponse;

class DashboardController extends Controller
{
    /**
     * Display the teacher dashboard.
     */
    public function index(Request $request): InertiaResponse
    {
        $user = $request->user();

        // Ensure user has a school organization and is a teacher
        if (! $user->organization || $user->organization->type !== 'school') {
            abort(403, 'Access denied. School organization required.');
        }

        $organization = $user->organization;

        // Get teacher's quizzes with counts
        $quizzes = $user->quizzes()
            ->withCount(['questions', 'quizSessions'])
            ->latest()
            ->take(5)
            ->get()
            ->map(function ($quiz) {
                return [
                    'id' => $quiz->id,
                    'title' => $quiz->title,
                    'description' => $quiz->description,
                    'questions_count' => $quiz->questions_count,
                    'sessions_count' => $quiz->quiz_sessions_count,
                    'created_at' => $quiz->created_at->diffForHumans(),
                    'status' => $quiz->status ?? 'draft',
                ];
            });

        // Get active live sessions hosted by this teacher
        $liveSessions = $user->quizSessions()
            ->with(['quiz:id,title', 'responses'])
            ->whereIn('status', ['waiting', 'active'])
            ->latest()
            ->take(3)
            ->get()
            ->map(function ($session) {
                return [
                    'id' => $session->id,
                    'quiz_title' => $session->quiz->title ?? 'Unknown Quiz',
                    'code' => $session->code,
                    'status' => $session->status,
                    'participants_count' => $session->responses->unique('user_id')->count(),
                    'current_question' => $session->current_question ?? 0,
                    'started_at' => $session->started_at?->diffForHumans(),
                ];
            });

        // Calculate statistics
        $totalQuizzes = $user->quizzes()->count();
        $quizzesThisWeek = $user->quizzes()
            ->where('created_at', '>=', now()->subWeek())
            ->count();

        $totalSessions = $user->quizSessions()->count();
        $sessionsThisMonth = $user->quizSessions()
            ->where('created_at', '>=', now()->subMonth())
            ->count();

        // Calculate total students taught (unique students who responded to teacher's quizzes)
        // Students enrolled in this teacher's organization
        $enrolledStudentsQuery = User::where('organization_id', $organization->id)
            ->where('role', 'student');

        $totalStudentsEnrolled = (clone $enrolledStudentsQuery)->count();
        $studentsJoinedThisMonth = (clone $enrolledStudentsQuery)
            ->where('created_at', '>=', now()->subMonth())
            ->count();

        // Calculate average score for teacher's quizzes
        $avgScore = $this->calculateAverageScore($user);
        $previousWeekScore = $this->calculateAverageScore($user, now()->subWeek(), now()->subWeeks(2));
        $scoreTrend = $previousWeekScore > 0 ? round($avgScore - $previousWeekScore, 1) : 0;

        // Calculate completion rate
        $totalResponses = Response::whereHas('quizSession', function ($query) use ($user) {
            $query->where('host_id', $user->id);
        })->count();

        $completedSessions = $user->quizSessions()
            ->where('status', 'completed')
            ->count();

        $completionRate = $totalSessions > 0 ? round(($completedSessions / $totalSessions) * 100) : 0;

        $stats = [
            'total_quizzes' => $totalQuizzes,
            'quizzes_this_week' => $quizzesThisWeek,
            'total_sessions' => $totalSessions,
            'sessions_this_month' => $sessionsThisMonth,
            'total_students_enrolled' => $totalStudentsEnrolled,
            'students_joined_this_month' => $studentsJoinedThisMonth,
            'active_sessions' => $liveSessions->count(),
            'avg_score' => $avgScore,
            'score_trend' => $scoreTrend,
            'completion_rate' => $completionRate,
        ];

        // Recent student performances
        $recentPerformances = Response::whereHas('quizSession', function ($query) use ($user) {
            $query->where('host_id', $user->id);
        })
            ->with(['user:id,name,email', 'quizSession.quiz:id,title'])
            ->latest()
            ->take(5)
            ->get()
            ->map(function ($response) {
                return [
                    'student_name' => $response->user->name ?? 'Guest',
                    'student_email' => $response->user->email ?? 'N/A',
                    'quiz_title' => $response->quizSession->quiz->title ?? 'Unknown',
                    'score' => $response->is_correct ? 100 : 0,
                    'submitted_at' => $response->created_at->diffForHumans(),
                ];
            });

        // Recent activity
        $recentActivity = collect();

        // Add recent quizzes created
        $recentQuizzes = $user->quizzes()
            ->latest()
            ->take(3)
            ->get()
            ->map(function ($quiz) {
                return [
                    'type' => 'quiz_created',
                    'icon' => 'FileQuestion',
                    'message' => "Created quiz: {$quiz->title}",
                    'time' => $quiz->created_at->diffForHumans(),
                    'timestamp' => $quiz->created_at,
                ];
            });

        // Add recent sessions
        $recentSessionActivity = $user->quizSessions()
            ->with('quiz:id,title')
            ->latest()
            ->take(3)
            ->get()
            ->map(function ($session) {
                $message = match ($session->status) {
                    'completed' => "Completed session for: {$session->quiz->title}",
                    'active' => "Started live session for: {$session->quiz->title}",
                    default => "Created session for: {$session->quiz->title}",
                };

                return [
                    'type' => 'session',
                    'icon' => $session->status === 'completed' ? 'CheckCircle' : 'Radio',
                    'message' => $message,
                    'time' => $session->created_at->diffForHumans(),
                    'timestamp' => $session->created_at,
                ];
            });

        $recentActivity = $recentQuizzes->merge($recentSessionActivity)
            ->sortByDesc('timestamp')
            ->take(5)
            ->values();

        // Get assignments created by teacher
        $assignments = $user->assignments()
            ->with(['quiz:id,title'])
            ->withCount('attempts')
            ->latest()
            ->take(5)
            ->get()
            ->map(function ($assignment) {
                return [
                    'id' => $assignment->id,
                    'title' => $assignment->title ?? $assignment->quiz->title,
                    'quiz_title' => $assignment->quiz->title ?? 'Unknown',
                    'code' => $assignment->code,
                    'attempts_count' => $assignment->attempts_count,
                    'due_date' => $assignment->due_date?->format('M j, Y'),
                    'status' => $assignment->due_date && $assignment->due_date->isPast() ? 'expired' : 'active',
                ];
            });

        return Inertia::render('Teacher/Dashboard', [
            'stats' => $stats,
            'quizzes' => $quizzes,
            'liveSessions' => $liveSessions,
            'recentPerformances' => $recentPerformances,
            'recentActivity' => $recentActivity,
            'assignments' => $assignments,
            'teacher' => [
                'name' => $user->name,
                'email' => $user->email,
                'organization' => $organization->name,
            ],
            'enrolledStudents' => (clone $enrolledStudentsQuery)
                ->select('id', 'name', 'email', 'created_at')
                ->latest()
                ->get()
                ->map(fn ($student) => [
                    'id' => $student->id,
                    'name' => $student->name,
                    'email' => $student->email,
                    'class' => 'N/A',
                    'joined_at' => $student->created_at->format('M j, Y'),
                ]),
        ]);
    }

    /**
     * Calculate average score for teacher's quizzes.
     */
    private function calculateAverageScore($user, $endDate = null, $startDate = null): float
    {
        $query = Response::whereHas('quizSession', function ($query) use ($user) {
            $query->where('host_id', $user->id);
        });

        if ($endDate && $startDate) {
            $query->whereBetween('created_at', [$startDate, $endDate]);
        }

        $responses = $query->get();

        if ($responses->isEmpty()) {
            return 0;
        }

        $correctCount = $responses->where('is_correct', true)->count();
        $totalCount = $responses->count();

        return $totalCount > 0 ? round(($correctCount / $totalCount) * 100, 1) : 0;
    }

    /**
     * Enroll a new student in the platform.
     */
    public function enrollStudent(Request $request): \Illuminate\Http\RedirectResponse
    {
        $teacher = $request->user();
        $organization = $teacher->organization;

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'unique:users,email'],
            'password' => ['required', 'string', 'min:8', 'confirmed'],
        ]);

        $student = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
            'organization_id' => $organization->id,
            'role' => 'student',
        ]);

        return redirect()->route('teacher.dashboard')->with('success', "Student {$student->name} enrolled successfully!");
    }

    /**
     * Start a practice session with a quiz.
     */
    public function practiceSolo(Request $request, Quiz $quiz)
    {
        $teacher = $request->user();

        // Verify teacher owns the quiz
        if ($quiz->creator_id !== $teacher->id) {
            abort(403, 'Unauthorized to practice this quiz');
        }

        return redirect("/quizzes/{$quiz->id}/take");
    }

    /**
     * Start a live session.
     */
    public function startLiveSession(Request $request, Quiz $quiz)
    {
        $teacher = $request->user();

        // Verify teacher owns the quiz
        if ($quiz->creator_id !== $teacher->id) {
            abort(403, 'Unauthorized to host this quiz');
        }

        $quizSession = $quiz->quizSessions()->create([
            'host_id' => $teacher->id,
            'access_code' => strtoupper(str()->random(6)),
            'status' => 'waiting',
        ]);

        return redirect("/sessions/{$quizSession->id}/host");
    }

    /**
     * Create assignment from quiz.
     */
    public function createAssignment(Request $request, Quiz $quiz)
    {
        $teacher = $request->user();

        // Verify teacher owns the quiz
        if ($quiz->creator_id !== $teacher->id) {
            abort(403, 'Unauthorized to create assignment from this quiz');
        }

        $validated = $request->validate([
            'deadline' => ['nullable', 'date', 'after:today'],
        ]);

        $assignment = Assignment::create([
            'quiz_id' => $quiz->id,
            'creator_id' => $teacher->id,
            'title' => $quiz->title.' Assignment',
            'code' => strtoupper(str()->random(8)),
            'deadline' => $validated['deadline'] ?? now()->addDays(7),
        ]);

        return redirect()->route('teacher.assignments.index')->with('success', 'Assignment created successfully!');
    }

    /**
     * Display teacher's quizzes.
     */
    public function quizzes(Request $request): InertiaResponse
    {
        $user = $request->user();

        $quizzes = $user->quizzes()
            ->withCount(['questions', 'quizSessions'])
            ->latest()
            ->get()
            ->map(function ($quiz) {
                return [
                    'id' => $quiz->id,
                    'title' => $quiz->title,
                    'description' => $quiz->description,
                    'type' => $quiz->type,
                    'questions_count' => $quiz->questions_count,
                    'sessions_count' => $quiz->quiz_sessions_count,
                    'created_at' => $quiz->created_at->diffForHumans(),
                    'is_public' => $quiz->is_public,
                ];
            });

        return Inertia::render('Teacher/Quizzes/Index', [
            'quizzes' => $quizzes,
        ]);
    }
}
