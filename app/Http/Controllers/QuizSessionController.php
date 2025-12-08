<?php

namespace App\Http\Controllers;

use App\Events\QuestionChanged;
use App\Events\QuizEnded;
use App\Events\QuizSessionStarted;
use App\Models\Quiz;
use App\Models\QuizSession;
use App\Models\QuizSessionParticipant;
use App\Models\Response;
use App\Services\CodeLookupService;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;

class QuizSessionController extends Controller
{
    public function store(Request $request, Quiz $quiz)
    {
        $session = $quiz->quizSessions()->create([
            'host_id' => $request->user()->id,
            'access_code' => Str::upper(Str::random(6)),
            'status' => 'waiting',
        ]);

        return redirect()->route('quiz-sessions.host', $session);
    }

    public function host(QuizSession $session)
    {
        return Inertia::render('Quiz/Host', [
            'session' => $session->load('quiz.questions'),
        ]);
    }

    /**
     * Show the join page (GET request).
     */
    public function showJoin(Request $request)
    {
        $code = $request->query('code', '');

        return Inertia::render('Quiz/Join', [
            'initialCode' => $code,
        ]);
    }

    /**
     * Process join request (POST request).
     */
    public function join(Request $request)
    {
        $request->validate(['code' => 'required|string']);

        $codeLookup = new CodeLookupService;
        $result = $codeLookup->lookup($request->code);

        // Handle errors
        if ($result['type'] === 'error') {
            return back()->withErrors(['code' => $result['error']]);
        }

        // Handle assignment
        if ($result['type'] === 'assignment') {
            return redirect()->route('assignments.show', $result['model']->code);
        }

        // Handle live session
        $session = $result['model'];

        // Record participant
        QuizSessionParticipant::updateOrCreate(
            [
                'quiz_session_id' => $session->id,
                'user_id' => $request->user()->id,
            ],
            [
                'joined_at' => now(),
            ]
        );

        return redirect()->route('quiz-sessions.live', $session);
    }

    public function live(QuizSession $session)
    {
        return Inertia::render('Quiz/Live', [
            'session' => $session->load('quiz.questions'),
        ]);
    }

    public function start(QuizSession $session)
    {
        $session->update(['status' => 'active', 'started_at' => now()]);

        broadcast(new QuizSessionStarted($session->id))->toOthers();

        return response()->json(['message' => 'Quiz started']);
    }

    public function nextQuestion(QuizSession $session, Request $request)
    {
        $questionIndex = $request->input('index', 0);
        $question = $session->quiz->questions[$questionIndex] ?? null;

        if ($question) {
            broadcast(new QuestionChanged($session->id, $question))->toOthers();
        }

        return response()->json(['message' => 'Question updated']);
    }

    public function submitResponse(QuizSession $session, Request $request)
    {
        $request->validate([
            'question_id' => 'required|integer',
            'answer' => 'required|string',
            'time_taken' => 'nullable|integer',
        ]);

        $question = $session->quiz->questions()->find($request->question_id);

        if (! $question) {
            return response()->json(['error' => 'Question not found'], 404);
        }

        $isCorrect = in_array($request->answer, $question->correct_answer);
        $points = $isCorrect ? $question->points : 0;

        $response = Response::updateOrCreate(
            [
                'quiz_session_id' => $session->id,
                'user_id' => $request->user()->id,
                'question_id' => $request->question_id,
            ],
            [
                'answer' => [$request->answer],
                'is_correct' => $isCorrect,
                'score' => $points,
                'submitted_at' => now(),
                'time_taken' => $request->time_taken,
            ]
        );

        return response()->json([
            'correct' => $isCorrect,
            'points' => $points,
            'correctAnswer' => $question->correct_answer,
        ]);
    }

    public function end(QuizSession $session)
    {
        $session->update(['status' => 'completed', 'ended_at' => now()]);

        // Calculate leaderboard
        $leaderboard = Response::where('quiz_session_id', $session->id)
            ->selectRaw('user_id, SUM(score) as total_score, COUNT(CASE WHEN is_correct THEN 1 END) as correct_count')
            ->groupBy('user_id')
            ->orderByDesc('total_score')
            ->with('user:id,name,avatar')
            ->get()
            ->map(fn ($r) => [
                'user' => $r->user,
                'score' => $r->total_score,
                'correct' => $r->correct_count,
            ]);

        broadcast(new QuizEnded($session->id, $leaderboard))->toOthers();

        if (! request()->header('X-Inertia')) {
            return response()->json([
                'message' => 'Quiz ended',
                'leaderboard' => $leaderboard,
                'totalQuestions' => $session->quiz->questions()->count(),
            ]);
        }

        return redirect()->back()->with('success', 'Quiz session ended successfully.');
    }
}
