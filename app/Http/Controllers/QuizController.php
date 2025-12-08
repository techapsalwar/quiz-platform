<?php

namespace App\Http\Controllers;

use App\Imports\QuestionsImport;
use App\Models\Quiz;
use App\Services\DocumentParserService;
use App\Services\QuestionGeneratorService;
use Illuminate\Http\Request;
use Maatwebsite\Excel\Facades\Excel;

class QuizController extends Controller
{
    public function create()
    {
        return \Inertia\Inertia::render('Quiz/Create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'time_limit' => 'nullable|integer',
            'time_limit_type' => 'nullable|in:quiz,question',
            'type' => 'required|in:exam,practice',
            'questions' => 'required|array|min:1',
            'questions.*.content' => 'required|string',
            'questions.*.type' => 'required|in:mcq,true_false,fill_blank',
            'questions.*.options' => 'nullable|array',
            'questions.*.correct_answer' => 'required|array',
            'questions.*.points' => 'required|integer|min:1',
            'questions.*.time_limit' => 'nullable|integer|min:5',
        ]);

        $quiz = $request->user()->quizzes()->create([
            'title' => $validated['title'],
            'description' => $validated['description'],
            'time_limit' => $validated['time_limit'],
            'time_limit_type' => $validated['time_limit_type'] ?? 'quiz',
            'type' => $validated['type'],
            'is_public' => true,
            'organization_id' => $request->user()->organization_id,
        ]);

        foreach ($validated['questions'] as $qData) {
            $quiz->questions()->create($qData);
        }

        return redirect()->route('dashboard')->with('success', 'Quiz created successfully!');
    }

    public function edit(Quiz $quiz)
    {
        $quiz->load('questions');

        return \Inertia\Inertia::render('Quiz/Create', [
            'quiz' => $quiz,
        ]);
    }

    public function update(Request $request, Quiz $quiz)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'time_limit' => 'nullable|integer',
            'time_limit_type' => 'nullable|in:quiz,question',
            'type' => 'required|in:exam,practice',
            'questions' => 'required|array|min:1',
            'questions.*.content' => 'required|string',
            'questions.*.type' => 'required|in:mcq,true_false,fill_blank',
            'questions.*.options' => 'nullable|array',
            'questions.*.correct_answer' => 'required|array',
            'questions.*.points' => 'required|integer|min:1',
            'questions.*.time_limit' => 'nullable|integer|min:5',
        ]);

        \Illuminate\Support\Facades\DB::transaction(function () use ($quiz, $validated) {
            $quiz->update([
                'title' => $validated['title'],
                'description' => $validated['description'],
                'time_limit' => $validated['time_limit'],
                'time_limit_type' => $validated['time_limit_type'] ?? 'quiz',
                'type' => $validated['type'],
            ]);

            // Replace questions
            $quiz->questions()->delete();

            foreach ($validated['questions'] as $qData) {
                $quiz->questions()->create($qData);
            }
        });

        return redirect()->route('dashboard')->with('success', 'Quiz updated successfully!');
    }

    public function show(Quiz $quiz)
    {
        $quiz->load('questions');

        return \Inertia\Inertia::render('Quiz/Take', [
            'quiz' => $quiz,
        ]);
    }

    public function import(Request $request, Quiz $quiz)
    {
        $request->validate([
            'file' => 'required|mimes:xlsx,xls,csv',
        ]);

        Excel::import(new QuestionsImport($quiz->id), $request->file('file'));

        return redirect()->back()->with('success', 'Questions imported successfully!');
    }

    public function generate(Request $request, \App\Services\AiQuizService $aiService)
    {
        $validated = $request->validate([
            'topic' => 'required|string|max:255',
            'count' => 'nullable|integer|min:1|max:20',
            'difficulty' => 'nullable|string|in:easy,medium,hard',
        ]);

        try {
            $questions = $aiService->generateQuestions(
                $validated['topic'],
                $validated['count'] ?? 5,
                $validated['difficulty'] ?? 'medium'
            );

            return response()->json($questions);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    public function parseImport(Request $request)
    {
        $request->validate([
            'file' => 'required|mimes:xlsx,xls,csv',
        ]);

        try {
            $file = $request->file('file');
            $extension = $file->getClientOriginalExtension();

            $questions = [];

            if ($extension === 'csv') {
                $handle = fopen($file->getRealPath(), 'r');
                $headers = fgetcsv($handle); // Skip header row

                while (($row = fgetcsv($handle)) !== false) {
                    if (empty($row[0])) {
                        continue;
                    } // Skip empty rows

                    $options = array_filter([
                        $row[1] ?? null,
                        $row[2] ?? null,
                        $row[3] ?? null,
                        $row[4] ?? null,
                    ]);

                    $questions[] = [
                        'content' => $row[0],
                        'type' => 'mcq',
                        'options' => array_values($options),
                        'correct_answer' => [$row[5] ?? ''],
                        'points' => (int) ($row[6] ?? 1),
                        'time_limit' => 30,
                    ];
                }
                fclose($handle);
            } else {
                // For xlsx/xls, use Laravel Excel
                $data = Excel::toArray(null, $file)[0] ?? [];
                $headers = array_shift($data); // Remove header row

                foreach ($data as $row) {
                    if (empty($row[0])) {
                        continue;
                    }

                    $options = array_filter([
                        $row[1] ?? null,
                        $row[2] ?? null,
                        $row[3] ?? null,
                        $row[4] ?? null,
                    ]);

                    $questions[] = [
                        'content' => $row[0],
                        'type' => 'mcq',
                        'options' => array_values($options),
                        'correct_answer' => [$row[5] ?? ''],
                        'points' => (int) ($row[6] ?? 1),
                        'time_limit' => 30,
                    ];
                }
            }

            return response()->json([
                'success' => true,
                'questions' => $questions,
                'count' => count($questions),
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'error' => 'Failed to parse file: '.$e->getMessage(),
            ], 400);
        }
    }

    /**
     * Parse a document (PDF/DOCX) and generate quiz questions algorithmically.
     */
    public function parseDocument(
        Request $request,
        DocumentParserService $documentParser,
        QuestionGeneratorService $questionGenerator
    ) {
        $request->validate([
            'file' => 'required|mimes:pdf,docx,doc|max:10240', // Max 10MB
            'count' => 'nullable|integer|min:1|max:20',
        ]);

        try {
            $file = $request->file('file');
            $count = $request->input('count', 5);

            // Extract text from document
            $text = $documentParser->extractText($file);

            if (strlen($text) < 100) {
                return response()->json([
                    'success' => false,
                    'error' => 'Document contains insufficient text content. Please upload a document with more text.',
                ], 400);
            }

            // Generate questions from extracted text
            $questions = $questionGenerator->generateQuestions($text, $count);

            if (empty($questions)) {
                return response()->json([
                    'success' => false,
                    'error' => 'Could not generate questions from the document. Try a document with more factual content.',
                ], 400);
            }

            return response()->json([
                'success' => true,
                'questions' => $questions,
                'count' => count($questions),
                'extracted_length' => strlen($text),
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'error' => 'Failed to process document: '.$e->getMessage(),
            ], 400);
        }
    }
}
