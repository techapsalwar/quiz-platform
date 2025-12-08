<?php

namespace App\Http\Controllers\School;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    /**
     * Display the school dashboard.
     */
    public function index(Request $request): Response
    {
        $user = $request->user();

        // Ensure user has a school organization
        if (! $user->organization || $user->organization->type !== 'school') {
            abort(403, 'Access denied. School organization required.');
        }

        $organization = $user->organization;

        // Get teachers (users with role 'teacher' in this organization)
        $teachers = User::where('organization_id', $organization->id)
            ->where('role', 'teacher')
            ->withCount(['quizzes', 'quizzes as quizzes_last_week' => function ($query) {
                $query->where('created_at', '>=', now()->subWeek());
            }])
            ->take(5)
            ->get()
            ->map(function ($teacher) {
                return [
                    'id' => $teacher->id,
                    'name' => $teacher->name,
                    'email' => $teacher->email,
                    'subject' => $teacher->subject ?? null,
                    'students_count' => 0, // To be implemented with student relationships
                    'quizzes_last_week' => $teacher->quizzes_last_week ?? 0,
                    'avg_quizzes_per_week' => round(($teacher->quizzes_count ?? 0) / 4, 1), // Rough average
                    'status' => 'active',
                ];
            });

        // Calculate statistics
        $totalTeachers = User::where('organization_id', $organization->id)
            ->where('role', 'teacher')
            ->count();

        $totalStudents = User::where('organization_id', $organization->id)
            ->where('role', 'student')
            ->count();

        $quizzesThisWeek = $organization->quizzes()
            ->where('created_at', '>=', now()->subWeek())
            ->count();

        $liveSessionsCount = $organization->quizzes()
            ->whereHas('quizSessions', function ($query) {
                $query->where('status', 'active');
            })
            ->count();

        // Calculate average quiz score from actual responses
        $avgQuizScore = $this->calculateAverageScore($organization);
        $previousWeekScore = $this->calculateAverageScore($organization, now()->subWeek(), now()->subWeeks(2));
        $scoreTrend = $previousWeekScore > 0 ? round($avgQuizScore - $previousWeekScore, 1) : 0;

        // Calculate active students (those who took quiz in last 30 days)
        $activeStudentsCount = User::where('organization_id', $organization->id)
            ->where('role', 'student')
            ->whereHas('responses', function ($query) {
                $query->where('created_at', '>=', now()->subMonth());
            })
            ->count();

        $activeStudentsPercentage = $totalStudents > 0 ? round(($activeStudentsCount / $totalStudents) * 100) : 0;

        $stats = [
            'total_teachers' => $totalTeachers,
            'new_teachers_this_month' => User::where('organization_id', $organization->id)
                ->where('role', 'teacher')
                ->where('created_at', '>=', now()->subMonth())
                ->count(),
            'total_students' => $totalStudents,
            'active_students_percentage' => $activeStudentsPercentage,
            'quizzes_this_week' => $quizzesThisWeek,
            'live_sessions_count' => $liveSessionsCount,
            'avg_quiz_score' => $avgQuizScore,
            'score_trend' => $scoreTrend,
        ];

        // Recent activity
        $recentActivity = [
            [
                'type' => 'teacher',
                'message' => 'New teacher John Smith joined',
                'time' => '2 hours ago',
            ],
            [
                'type' => 'quiz',
                'message' => '15 students completed "Math Quiz 101"',
                'time' => '4 hours ago',
            ],
            [
                'type' => 'student',
                'message' => '5 new students enrolled',
                'time' => '1 day ago',
            ],
        ];

        // Performance data
        $performanceData = [
            'completion_rate' => 85,
            'active_teachers_percentage' => 92,
        ];

        return Inertia::render('School/Dashboard', [
            'school' => [
                'id' => $organization->id,
                'name' => $organization->name,
                'logo' => $organization->logo,
                'domain' => $organization->domain,
                'type' => $organization->type,
                'academic_year' => '2025-2026', // Could be stored in organization
            ],
            'stats' => $stats,
            'teachers' => $teachers,
            'recentActivity' => $recentActivity,
            'performanceData' => $performanceData,
        ]);
    }

    /**
     * Calculate average quiz score for the organization.
     */
    private function calculateAverageScore($organization, $startDate = null, $endDate = null): int
    {
        $query = $organization->quizzes()
            ->whereHas('quizSessions.responses');

        if ($startDate && $endDate) {
            $query->whereBetween('created_at', [$endDate, $startDate]);
        } elseif ($startDate === null) {
            $query->where('created_at', '>=', now()->subMonth());
        }

        $quizzes = $query->with(['quizSessions.responses'])->get();

        if ($quizzes->isEmpty()) {
            return 0;
        }

        $totalScore = 0;
        $totalResponses = 0;

        foreach ($quizzes as $quiz) {
            foreach ($quiz->quizSessions as $session) {
                foreach ($session->responses as $response) {
                    if ($response->is_correct) {
                        $totalScore++;
                    }
                    $totalResponses++;
                }
            }
        }

        return $totalResponses > 0 ? round(($totalScore / $totalResponses) * 100) : 0;
    }
}
