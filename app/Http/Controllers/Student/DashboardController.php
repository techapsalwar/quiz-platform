<?php

namespace App\Http\Controllers\Student;

use App\Http\Controllers\Controller;
use App\Models\Assignment;
use App\Models\AssignmentAttempt;
use App\Models\Quiz;
use App\Models\Response;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response as InertiaResponse;

class DashboardController extends Controller
{
    /**
     * Display the student dashboard.
     */
    public function index(Request $request): InertiaResponse
    {
        $user = $request->user();

        // Ensure user has a school organization and is a student
        if (! $user->organization || $user->organization->type !== 'school') {
            abort(403, 'Access denied. School organization required.');
        }

        $organization = $user->organization;

        // Calculate quiz statistics
        $totalQuizzesTaken = Response::where('user_id', $user->id)
            ->distinct('quiz_session_id')
            ->count('quiz_session_id');

        $totalAssignmentsTaken = AssignmentAttempt::where('user_id', $user->id)->count();

        // Calculate average score from responses
        $avgScore = $this->calculateAverageScore($user);
        $previousWeekScore = $this->calculateAverageScore($user, now()->subWeek(), now()->subWeeks(2));
        $scoreTrend = $previousWeekScore > 0 ? round($avgScore - $previousWeekScore, 1) : 0;

        // Calculate streak (consecutive days with activity)
        $streak = $this->calculateStreak($user);

        // Get class rank
        $classRank = $this->calculateClassRank($user, $organization);

        // Get pending assignments
        $pendingAssignments = Assignment::whereHas('quiz', function ($query) use ($organization) {
            $query->where('organization_id', $organization->id);
        })
            ->where('is_active', true)
            ->where(function ($query) {
                $query->whereNull('deadline')
                    ->orWhere('deadline', '>', now());
            })
            ->whereDoesntHave('attempts', function ($query) use ($user) {
                $query->where('user_id', $user->id)
                    ->whereNotNull('completed_at');
            })
            ->with(['quiz:id,title,description', 'creator:id,name'])
            ->latest()
            ->take(5)
            ->get()
            ->map(function ($assignment) {
                $daysLeft = $assignment->deadline ? now()->diffInDays($assignment->deadline, false) : null;

                return [
                    'id' => $assignment->id,
                    'title' => $assignment->title ?? $assignment->quiz->title,
                    'subject' => $assignment->quiz->description ?? 'General',
                    'teacher' => $assignment->creator->name ?? 'Unknown',
                    'code' => $assignment->code,
                    'deadline' => $assignment->deadline?->format('M j, Y'),
                    'days_left' => $daysLeft,
                    'urgency' => $this->getUrgencyLevel($daysLeft),
                ];
            });

        // Get recent quiz results
        $recentResults = Response::where('user_id', $user->id)
            ->with(['quizSession.quiz:id,title', 'question'])
            ->latest()
            ->take(20)
            ->get()
            ->groupBy('quiz_session_id')
            ->take(5)
            ->map(function ($responses, $sessionId) {
                $session = $responses->first()->quizSession;
                $correctCount = $responses->where('is_correct', true)->count();
                $totalCount = $responses->count();
                $score = $totalCount > 0 ? round(($correctCount / $totalCount) * 100) : 0;

                return [
                    'session_id' => $sessionId,
                    'quiz_title' => $session->quiz->title ?? 'Unknown Quiz',
                    'score' => $score,
                    'correct' => $correctCount,
                    'total' => $totalCount,
                    'date' => $responses->first()->created_at->format('M j, Y'),
                    'time_ago' => $responses->first()->created_at->diffForHumans(),
                ];
            })
            ->values();

        // Get subject-wise progress
        $subjectProgress = $this->calculateSubjectProgress($user);

        // Get achievements/badges
        $achievements = $this->getAchievements($user, $totalQuizzesTaken, $streak, $avgScore);

        // Get class leaderboard
        $leaderboard = $this->getClassLeaderboard($organization, $user);

        // Get recent activity
        $recentActivity = $this->getRecentActivity($user);

        $stats = [
            'quizzes_taken' => $totalQuizzesTaken + $totalAssignmentsTaken,
            'avg_score' => $avgScore,
            'score_trend' => $scoreTrend,
            'streak' => $streak,
            'class_rank' => $classRank['rank'],
            'total_in_class' => $classRank['total'],
            'points' => $this->calculatePoints($user),
        ];

        return Inertia::render('Student/Dashboard', [
            'stats' => $stats,
            'pendingAssignments' => $pendingAssignments,
            'recentResults' => $recentResults,
            'subjectProgress' => $subjectProgress,
            'achievements' => $achievements,
            'leaderboard' => $leaderboard,
            'recentActivity' => $recentActivity,
            'student' => [
                'name' => $user->name,
                'email' => $user->email,
                'avatar' => $user->avatar,
                'organization' => $organization->name,
            ],
        ]);
    }

    /**
     * Calculate average score for student.
     */
    private function calculateAverageScore($user, $endDate = null, $startDate = null): float
    {
        $query = Response::where('user_id', $user->id);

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
     * Calculate streak of consecutive active days.
     */
    private function calculateStreak($user): int
    {
        $streak = 0;
        $currentDate = now()->startOfDay();

        while (true) {
            $hasActivity = Response::where('user_id', $user->id)
                ->whereDate('created_at', $currentDate)
                ->exists();

            $hasAssignmentActivity = AssignmentAttempt::where('user_id', $user->id)
                ->whereDate('created_at', $currentDate)
                ->exists();

            if ($hasActivity || $hasAssignmentActivity) {
                $streak++;
                $currentDate = $currentDate->subDay();
            } else {
                break;
            }

            // Prevent infinite loop
            if ($streak > 365) {
                break;
            }
        }

        return $streak;
    }

    /**
     * Calculate class rank for student.
     */
    private function calculateClassRank($user, $organization): array
    {
        $students = User::where('organization_id', $organization->id)
            ->where('role', 'student')
            ->get()
            ->map(function ($student) {
                $responses = Response::where('user_id', $student->id)->get();
                $correctCount = $responses->where('is_correct', true)->count();
                $totalCount = $responses->count();
                $avgScore = $totalCount > 0 ? ($correctCount / $totalCount) * 100 : 0;

                return [
                    'id' => $student->id,
                    'avg_score' => $avgScore,
                ];
            })
            ->sortByDesc('avg_score')
            ->values();

        $rank = $students->search(function ($item) use ($user) {
            return $item['id'] === $user->id;
        });

        return [
            'rank' => $rank !== false ? $rank + 1 : $students->count(),
            'total' => $students->count(),
        ];
    }

    /**
     * Get urgency level for assignment.
     */
    private function getUrgencyLevel($daysLeft): string
    {
        if ($daysLeft === null) {
            return 'none';
        }
        if ($daysLeft < 0) {
            return 'overdue';
        }
        if ($daysLeft <= 1) {
            return 'critical';
        }
        if ($daysLeft <= 3) {
            return 'high';
        }

        return 'normal';
    }

    /**
     * Calculate subject-wise progress.
     */
    private function calculateSubjectProgress($user): array
    {
        // Group responses by quiz and calculate per-subject scores
        $responses = Response::where('user_id', $user->id)
            ->with(['quizSession.quiz'])
            ->get()
            ->groupBy(function ($response) {
                return $response->quizSession->quiz->description ?? 'General';
            });

        $subjectProgress = [];
        foreach ($responses as $subject => $subjectResponses) {
            $correctCount = $subjectResponses->where('is_correct', true)->count();
            $totalCount = $subjectResponses->count();
            $progress = $totalCount > 0 ? round(($correctCount / $totalCount) * 100) : 0;

            $subjectProgress[] = [
                'subject' => $subject,
                'progress' => $progress,
                'quizzes_taken' => $subjectResponses->unique('quiz_session_id')->count(),
                'mastery_level' => $this->getMasteryLevel($progress),
            ];
        }

        // Sort by progress descending
        usort($subjectProgress, fn ($a, $b) => $b['progress'] - $a['progress']);

        return array_slice($subjectProgress, 0, 5);
    }

    /**
     * Get mastery level based on progress.
     */
    private function getMasteryLevel($progress): string
    {
        if ($progress >= 80) {
            return 'Advanced';
        }
        if ($progress >= 60) {
            return 'Intermediate';
        }
        if ($progress >= 40) {
            return 'Beginner';
        }

        return 'Novice';
    }

    /**
     * Get achievements for student.
     */
    private function getAchievements($user, $quizzesTaken, $streak, $avgScore): array
    {
        $achievements = [
            [
                'id' => 'quiz_master',
                'name' => 'Quiz Master',
                'description' => 'Complete 100 quizzes',
                'icon' => '🏆',
                'progress' => min($quizzesTaken, 100),
                'target' => 100,
                'unlocked' => $quizzesTaken >= 100,
            ],
            [
                'id' => 'streak_hero',
                'name' => 'Streak Hero',
                'description' => '30-day learning streak',
                'icon' => '🔥',
                'progress' => min($streak, 30),
                'target' => 30,
                'unlocked' => $streak >= 30,
            ],
            [
                'id' => 'perfect_score',
                'name' => 'Perfect Score',
                'description' => 'Get 100% on 10 quizzes',
                'icon' => '🎯',
                'progress' => $this->getPerfectScoreCount($user),
                'target' => 10,
                'unlocked' => $this->getPerfectScoreCount($user) >= 10,
            ],
            [
                'id' => 'consistent_learner',
                'name' => 'Consistent Learner',
                'description' => 'Maintain 80% average score',
                'icon' => '⭐',
                'progress' => min($avgScore, 80),
                'target' => 80,
                'unlocked' => $avgScore >= 80,
            ],
            [
                'id' => 'speed_demon',
                'name' => 'Speed Demon',
                'description' => 'Complete 50 quizzes in one month',
                'icon' => '⚡',
                'progress' => min($quizzesTaken, 50),
                'target' => 50,
                'unlocked' => $quizzesTaken >= 50,
            ],
            [
                'id' => 'perfect_week',
                'name' => 'Perfect Week',
                'description' => 'Score 100% on 5 consecutive quizzes',
                'icon' => '✨',
                'progress' => min($this->getPerfectScoreCount($user), 5),
                'target' => 5,
                'unlocked' => $this->getPerfectScoreCount($user) >= 5,
            ],
        ];

        return $achievements;
    }

    /**
     * Get count of perfect scores.
     */
    private function getPerfectScoreCount($user): int
    {
        return Response::where('user_id', $user->id)
            ->selectRaw('quiz_session_id, COUNT(*) as total, SUM(CASE WHEN is_correct = 1 THEN 1 ELSE 0 END) as correct')
            ->groupBy('quiz_session_id')
            ->havingRaw('correct = total')
            ->get()
            ->count();
    }

    /**
     * Get class leaderboard.
     */
    private function getClassLeaderboard($organization, $currentUser): array
    {
        $students = User::where('organization_id', $organization->id)
            ->where('role', 'student')
            ->get()
            ->map(function ($student) {
                $responses = Response::where('user_id', $student->id)->get();
                $correctCount = $responses->where('is_correct', true)->count();
                $totalCount = $responses->count();
                $avgScore = $totalCount > 0 ? round(($correctCount / $totalCount) * 100) : 0;

                return [
                    'id' => $student->id,
                    'name' => $student->name,
                    'avatar' => $student->avatar,
                    'score' => $avgScore,
                    'quizzes' => $responses->unique('quiz_session_id')->count(),
                ];
            })
            ->sortByDesc('score')
            ->take(10)
            ->values()
            ->map(function ($student, $index) use ($currentUser) {
                return array_merge($student, [
                    'rank' => $index + 1,
                    'is_current_user' => $student['id'] === $currentUser->id,
                ]);
            });

        return $students->toArray();
    }

    /**
     * Get recent activity for student.
     */
    private function getRecentActivity($user): array
    {
        $activities = collect();

        // Get recent quiz responses
        $recentResponses = Response::where('user_id', $user->id)
            ->with(['quizSession.quiz:id,title'])
            ->latest()
            ->take(10)
            ->get()
            ->groupBy('quiz_session_id')
            ->take(3)
            ->map(function ($responses) {
                $session = $responses->first()->quizSession;
                $correctCount = $responses->where('is_correct', true)->count();
                $totalCount = $responses->count();
                $score = $totalCount > 0 ? round(($correctCount / $totalCount) * 100) : 0;

                return [
                    'type' => 'quiz_completed',
                    'icon' => 'CheckCircle',
                    'message' => "Completed \"{$session->quiz->title}\" with {$score}%",
                    'time' => $responses->first()->created_at->diffForHumans(),
                    'timestamp' => $responses->first()->created_at,
                ];
            });

        // Get recent assignment attempts
        $recentAttempts = AssignmentAttempt::where('user_id', $user->id)
            ->with(['assignment.quiz:id,title'])
            ->latest()
            ->take(3)
            ->get()
            ->map(function ($attempt) {
                return [
                    'type' => 'assignment_completed',
                    'icon' => 'BookOpen',
                    'message' => "Submitted \"{$attempt->assignment->quiz->title}\" assignment",
                    'time' => $attempt->created_at->diffForHumans(),
                    'timestamp' => $attempt->created_at,
                ];
            });

        return $recentResponses->merge($recentAttempts)
            ->sortByDesc('timestamp')
            ->take(5)
            ->values()
            ->toArray();
    }

    /**
     * Calculate total points for student.
     */
    private function calculatePoints($user): int
    {
        $responses = Response::where('user_id', $user->id)->get();

        // 10 points per correct answer, 2 points per attempt
        $correctPoints = $responses->where('is_correct', true)->count() * 10;
        $participationPoints = $responses->unique('quiz_session_id')->count() * 2;

        return $correctPoints + $participationPoints;
    }
}
