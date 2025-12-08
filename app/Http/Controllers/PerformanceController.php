<?php

namespace App\Http\Controllers;

use App\Models\QuizSession;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class PerformanceController extends Controller
{
    public function index()
    {
        $user = Auth::user();

        // Get recent sessions
        $sessions = QuizSession::whereHas('responses', function ($query) use ($user) {
            $query->where('user_id', $user->id);
        })
            ->with(['quiz'])
            ->orderBy('created_at', 'desc')
            ->get()
            ->map(function ($session) use ($user) {
                // Calculate basic stats for list
                $responses = $session->responses->where('user_id', $user->id);
                $score = $responses->sum('score');
                $totalQuestions = $session->quiz->questions()->count();
                // Estimate total potential points? simpler to just show score for now.
                // Or accuracy.
                $correct = $responses->where('is_correct', true)->count();
                $accuracy = $totalQuestions > 0 ? round(($correct / $totalQuestions) * 100) : 0;

                return [
                    'id' => $session->id,
                    'quiz_title' => $session->quiz->title,
                    'date' => $session->created_at->diffForHumans(),
                    'raw_date' => $session->created_at->format('Y-m-d'),
                    'score' => $score,
                    'accuracy' => $accuracy,
                ];
            });

        // Chart Data: Last 10 sessions chronologically
        $chartData = $sessions->reverse()->values()->take(20)->map(function ($s) {
            return [
                'date' => $s['raw_date'],
                'accuracy' => $s['accuracy'],
                'score' => $s['score'],
                'quiz' => $s['quiz_title'],
            ];
        });

        return Inertia::render('Performance/Index', [
            'sessions' => $sessions,
            'chartData' => $chartData,
        ]);
    }

    public function show(QuizSession $session)
    {
        $user = Auth::user();

        // Ensure user participated
        if (! $session->responses()->where('user_id', $user->id)->exists()) {
            abort(403, 'You did not participate in this session.');
        }

        $session->load(['quiz.questions']);

        // User Stats
        $responses = $session->responses()
            ->where('user_id', $user->id)
            ->get()
            ->keyBy('question_id');

        $questions = $session->quiz->questions->map(function ($q) use ($responses) {
            $response = $responses->get($q->id);

            return [
                'id' => $q->id,
                'content' => $q->content,
                'correct_answer' => $q->correct_answer,
                'user_answer' => $response ? $response->answer : null,
                'is_correct' => $response ? $response->is_correct : false,
                'time_taken' => $response ? $response->time_taken : 0,
                'score' => $response ? $response->score : 0,
                'points' => $q->points,
            ];
        });

        $totalQuestions = $questions->count();
        $correctCount = $questions->where('is_correct', true)->count();
        $accuracy = $totalQuestions > 0 ? round(($correctCount / $totalQuestions) * 100) : 0;
        $totalScore = $questions->sum('score');
        $avgTime = $questions->avg('time_taken');

        // Comparison / Rank
        // Get all participants
        $allParticipants = $session->responses()
            ->select('user_id', DB::raw('SUM(score) as total_score'))
            ->groupBy('user_id')
            ->orderByDesc('total_score')
            ->get();

        $rank = $allParticipants->search(function ($p) use ($user) {
            return $p->user_id === $user->id;
        }) + 1;

        $totalParticipants = $allParticipants->count();
        $percentile = $totalParticipants > 1
            ? round((($totalParticipants - $rank) / ($totalParticipants - 1)) * 100)
            : 100;

        $avgScore = $allParticipants->avg('total_score');

        return Inertia::render('Performance/Report', [
            'session' => [
                'id' => $session->id,
                'quiz_title' => $session->quiz->title,
                'date' => $session->created_at->format('M d, Y'),
            ],
            'stats' => [
                'accuracy' => $accuracy,
                'score' => $totalScore,
                'correct' => $correctCount,
                'total' => $totalQuestions,
                'avg_time' => round($avgTime, 1),
                'rank' => $rank,
                'total_participants' => $totalParticipants,
                'percentile' => $percentile,
                'avg_score' => round($avgScore),
            ],
            'questions' => $questions,
            'comparison' => [
                'user_score' => $totalScore,
                'avg_score' => round($avgScore),
                'top_score' => $allParticipants->first()->total_score ?? 0,
            ],
        ]);
    }
}
