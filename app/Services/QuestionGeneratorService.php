<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class QuestionGeneratorService
{
    // ==========================================
    // HYBRID / AI PROPERTIES
    // ==========================================

    protected array $garbagePhrases = [
        'you have learnt', 'recall that', 'we have discussed', 'let us see',
        'activity', 'figure', 'table', 'chapter', 'questions', 'page',
        'click to mark', 'options', 'note that', 'in this section', 'by now',
        'surely you must', 'previous classes', 'in this chapter', 'do you know',
    ];

    protected array $triggers = [
        'is defined as', 'known as', 'refers to', 'because', 'due to',
        'consists of', 'classified into', 'reaction', 'property of',
        'function of', 'caused by', 'result of', 'example of',
    ];

    // ==========================================
    // ALGORITHMIC PROPERTIES
    // ==========================================

    /**
     * Question templates for different sentence patterns.
     *
     * @var array<string, array{pattern: string, template: string, answerGroup: int}>
     */
    protected array $questionTemplates = [
        // Definition patterns: "X is a/an Y" -> "What is X?"
        'definition' => [
            'pattern' => '/^(?!You|We|They|It|He|She|This|That)(.+?)\s+(is|are|was|were)\s+(a|an|the)\s+(.+?)\.?$/i',
            'template' => 'What {verb} {subject}?',
            'answerGroup' => 4,
            'subjectGroup' => 1,
            'verbGroup' => 2,
        ],
        // "X is known as Y" -> "What is X known as?"
        'known_as' => [
            'pattern' => '/^(?!You|We|They|It|He|She|This|That)(.+?)\s+(is|are|was|were)\s+(known as|called|named|referred to as)\s+(.+?)\.?$/i',
            'template' => 'What {verb} {subject} {relation}?',
            'answerGroup' => 4,
            'subjectGroup' => 1,
            'verbGroup' => 2,
            'relationGroup' => 3,
        ],
        // "X was founded/invented/discovered in Y" -> "When was X founded?"
        'when_event' => [
            'pattern' => '/^(?!You|We|They|It|He|She|This|That)(.+?)\s+(was|were)\s+(founded|invented|discovered|established|created|born|built)\s+(?:in\s+)?(\d{4}|\w+\s+\d{1,2},?\s+\d{4})\.?$/i',
            'template' => 'When was {subject} {action}?',
            'answerGroup' => 4,
            'subjectGroup' => 1,
            'actionGroup' => 3,
        ],
        // "X founded/invented Y" -> "Who founded Y?"
        'who_action' => [
            'pattern' => '/^([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)\s+(founded|invented|discovered|created|developed|wrote|designed|built)\s+(.+?)\.?$/i',
            'template' => 'Who {action} {object}?',
            'answerGroup' => 1,
            'actionGroup' => 2,
            'objectGroup' => 3,
        ],
        // "X is located in Y" -> "Where is X located?"
        'where_located' => [
            'pattern' => '/^(?!You|We|They|It|He|She|This|That)(.+?)\s+(is|are|was|were)\s+located\s+(?:in|at|on)\s+(.+?)\.?$/i',
            'template' => 'Where {verb} {subject} located?',
            'answerGroup' => 3,
            'subjectGroup' => 1,
            'verbGroup' => 2,
        ],
        // "X contains/has Y" -> "What does X contain?"
        'contains' => [
            'pattern' => '/^(?!You|We|They|It|He|She|This|That)(.+?)\s+(contains?|has|have|had|includes?|consists?\s+of)\s+(.+?)\.?$/i',
            'template' => 'What does {subject} {verb}?',
            'answerGroup' => 3,
            'subjectGroup' => 1,
            'verbGroup' => 2,
        ],
        // "The capital of X is Y" -> "What is the capital of X?"
        'capital_of' => [
            'pattern' => '/^The\s+(capital|president|leader|founder|CEO|king|queen|head)\s+of\s+(.+?)\s+(is|was)\s+(.+?)\.?$/i',
            'template' => 'Who/What {verb} the {role} of {place}?',
            'answerGroup' => 4,
            'roleGroup' => 1,
            'placeGroup' => 2,
            'verbGroup' => 3,
        ],
        // "X has a population of Y" -> "What is the population of X?"
        'measurement' => [
            'pattern' => '/^(.+?)\s+has\s+(?:a\s+)?(population|area|height|length|width|size|capacity)\s+of\s+(.+?)\.?$/i',
            'template' => 'What is the {measure} of {subject}?',
            'answerGroup' => 3,
            'subjectGroup' => 1,
            'measureGroup' => 2,
        ],
    ];

    /**
     * Words that typically shouldn't be used as answers (stop words).
     *
     * @var array<string>
     */
    protected array $stopWords = [
        'the', 'a', 'an', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
        'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could', 'should',
        'may', 'might', 'must', 'shall', 'can', 'need', 'dare', 'ought', 'used',
        'to', 'of', 'in', 'for', 'on', 'with', 'at', 'by', 'from', 'as', 'into',
        'through', 'during', 'before', 'after', 'above', 'below', 'between',
        'and', 'but', 'or', 'nor', 'so', 'yet', 'both', 'either', 'neither',
        'not', 'only', 'own', 'same', 'than', 'too', 'very', 'just', 'also',
        'this', 'that', 'these', 'those', 'it', 'its', 'they', 'their', 'them',
        'which', 'who', 'whom', 'whose', 'what', 'where', 'when', 'why', 'how',
    ];

    /**
     * Categories of terms for generating relevant distractors.
     *
     * @var array<string, array<string>>
     */
    protected array $termCategories = [];

    // ==========================================
    // MAIN ENTRY POINT
    // ==========================================

    /**
     * Generate quiz questions from document text.
     * Uses Hybrid "Sniper" approach: PHP selects chunks -> AI generates questions.
     *
     * @return array<int, array{content:string, type:string, options:array, correct_answer:array, points:int, time_limit:int, hint?:string}>
     */
    public function generateQuestions(string $rawText, int $limit = 5): array
    {
        if (empty(trim($rawText))) {
            Log::warning('Empty document text provided');
            return [];
        }

        // Use Hybrid AI Approach exclusively
        try {
            $aiQuestions = $this->generateQuestionsHybrid($rawText, $limit);
            if (! empty($aiQuestions)) {
                Log::info('Successfully generated '.count($aiQuestions).' questions via Hybrid AI');
                return $aiQuestions;
            }
            Log::warning('Hybrid AI returned empty result');
        } catch (\Exception $e) {
            Log::error('Hybrid AI generation exception: '.$e->getMessage());
        }

        // Return empty array if no questions generated
        return [];
    }

    // ==========================================
    // HYBRID / AI METHODS
    // ==========================================

    /**
     * Hybrid Approach: Select high-value chunks and send to AI.
     */
    protected function generateQuestionsHybrid(string $rawText, int $limit): array
    {
        // Step 1: Get "Gold Nuggets" (High value chunks)
        $chunks = $this->getPromptsFromText($rawText, $limit);

        Log::info('Hybrid: Selected '.count($chunks).' chunks from document');

        if (empty($chunks)) {
            Log::warning('No chunks selected; document may lack substantial content');
            return [];
        }

        // Step 2: Send to AI (Batch processing)
        try {
            $questions = $this->generateQuestionsViaAIBatch($chunks);
            Log::info('AI generated '.count($questions).' questions');
            return $questions;
        } catch (\Exception $e) {
            Log::error('AI batch generation failed: '.$e->getMessage());
            return [];
        }
    }

    /**
     * Selects the best paragraphs/sentences for question generation.
     */
    protected function getPromptsFromText(string $fullText, int $maxQuestions): array
    {
        $text = $this->preprocessText($fullText);

        Log::info('Processing text of length: '.strlen($text));

        // Split into sentences on period followed by space and capital letter
        $sentences = preg_split('/(?<=[.!?])\s+(?=[A-Z])/u', $text, -1, PREG_SPLIT_NO_EMPTY);
        
        Log::info('Split into '.count($sentences).' sentences');

        if (empty($sentences)) {
            Log::warning('No sentences extracted from text');
            return [];
        }

        // Filter sentences: remove very short, very long, questions, and pure instructions
        $chunks = [];
        foreach ($sentences as $sentence) {
            $s = trim($sentence);

            // Reasonable length (40-500 chars)
            if (strlen($s) < 40 || strlen($s) > 500) {
                continue;
            }

            // Skip if it's a question
            if (str_ends_with($s, '?')) {
                continue;
            }

            // Skip pure instructions/metadata
            if (preg_match('/^(Activity|Table|Figure|Click|Try|Now|Example|Summary|Learning|Keywords|Objectives|Outcomes|Test your)/i', $s)) {
                continue;
            }

            $chunks[] = $s;
        }

        Log::info('After filtering: '.count($chunks).' valid sentences');

        if (empty($chunks)) {
            Log::warning('No valid content sentences found after filtering');
            return [];
        }

        // Select up to maxQuestions chunks
        // Prioritize those with trigger words, then take the rest
        $selectedContexts = [];
        $selectedIndices = [];

        // First pass: chunks with triggers
        foreach ($chunks as $index => $chunk) {
            if (count($selectedContexts) >= $maxQuestions) {
                break;
            }

            foreach ($this->triggers as $trigger) {
                if (stripos($chunk, $trigger) !== false) {
                    $selectedContexts[] = $chunk;
                    $selectedIndices[] = $index;
                    break;
                }
            }
        }

        // Second pass: fill remaining with any chunk that looks factual
        if (count($selectedContexts) < $maxQuestions) {
            foreach ($chunks as $index => $chunk) {
                if (count($selectedContexts) >= $maxQuestions || in_array($index, $selectedIndices)) {
                    continue;
                }

                // Only add if it looks factual
                if (preg_match('/(is|are|was|were|called|known|defined|has|have|contains|composed|found|located|discovered|occurs|function|property|result)/i', $chunk)) {
                    $selectedContexts[] = $chunk;
                }
            }
        }

        Log::info('Selected '.count($selectedContexts).' chunks for AI processing');

        return $selectedContexts;
    }

    /**
     * Call AI to generate questions from chunks in a batch.
     */
    protected function generateQuestionsViaAIBatch(array $chunks): array
    {
        $apiKey = config('services.gemini.api_key');
        $model = config('services.gemini.model', 'gemini-2.5-flash');

        if (empty($apiKey)) {
            Log::error('Gemini API Key is not configured');
            throw new \Exception('Gemini API Key is missing.');
        }

        $baseUrl = 'https://generativelanguage.googleapis.com/v1beta/models/';

        $prompt = "You are an expert CBSE teacher. Analyze the following text snippets and create ONE high-quality Multiple Choice Question (MCQ) for EACH snippet.\n\n";

        foreach ($chunks as $index => $chunk) {
            $prompt .= 'SNIPPET '.($index + 1).":\n\"".$chunk."\"\n\n";
        }

        $prompt .= <<<EOT
RULES:
1. Create exactly one MCQ per snippet.
2. Return ONLY a JSON object with an array of questions under the key "questions".
3. Each question object must have: "question", "options" (array of 4 strings), "correct_option" (string matching one option), "explanation".
4. Distractors must be plausible and different from the correct answer.
5. Questions should be educational and test understanding, not trivial facts.

JSON FORMAT (nothing else, only JSON):
{
    "questions": [
        {
            "question": "The question text here?",
            "options": ["Option A", "Option B", "Option C", "Option D"],
            "correct_option": "Option A",
            "explanation": "Why A is correct..."
        }
    ]
}
EOT;

        Log::info('Calling Gemini API with '.count($chunks).' chunks, model: '.$model);

        try {
            $response = Http::withHeaders(['Content-Type' => 'application/json'])
                ->timeout(60)
                ->post("{$baseUrl}{$model}:generateContent?key={$apiKey}", [
                    'contents' => [['parts' => [['text' => $prompt]]]],
                ]);

            if ($response->failed()) {
                Log::error('Gemini API request failed', [
                    'status' => $response->status(),
                    'body' => $response->body(),
                ]);
                throw new \Exception('API returned status '.$response->status());
            }

            $data = $response->json();
            
            if (! isset($data['candidates'][0]['content']['parts'][0]['text'])) {
                Log::error('Unexpected API response structure', ['response' => $data]);
                throw new \Exception('Unexpected API response structure');
            }

            $text = $data['candidates'][0]['content']['parts'][0]['text'];
            
            // Clean up JSON if wrapped in markdown code blocks
            $text = str_replace(['```json', '```'], '', $text);
            $text = trim($text);

            Log::info('Raw AI response (first 500 chars): '.substr($text, 0, 500));

            $json = json_decode($text, true);
            
            if ($json === null) {
                Log::error('Failed to decode AI response as JSON', ['response' => $text]);
                throw new \Exception('Invalid JSON from AI');
            }

            $aiQuestions = $json['questions'] ?? [];
            Log::info('Parsed '.count($aiQuestions).' questions from AI response');

            if (empty($aiQuestions)) {
                Log::warning('AI response contained no questions');
                return [];
            }

            $formattedQuestions = [];
            foreach ($aiQuestions as $q) {
                if (! isset($q['question'], $q['options'], $q['correct_option'])) {
                    Log::warning('Skipping malformed question', ['question' => $q]);
                    continue;
                }

                $formattedQuestions[] = [
                    'content' => $q['question'],
                    'type' => 'mcq',
                    'options' => $q['options'],
                    'correct_answer' => [$q['correct_option']],
                    'points' => 1,
                    'hint' => $q['explanation'] ?? '',
                ];
            }

            Log::info('Successfully formatted '.count($formattedQuestions).' questions');
            return $formattedQuestions;
        } catch (\Exception $e) {
            Log::error('AI batch generation exception: '.$e->getMessage(), ['exception' => $e]);
            throw $e;
        }
    }

    /**
     * 1. PRE-PROCESSING: remove headers, equations and filler text.
     */
    protected function preprocessText(string $text): string
    {
        // Remove section numbering like "2.4.3 "
        $text = preg_replace('/^\d+(?:\.\d+)+\s+/m', '', $text);

        // Remove Chapter/Unit headers and page artifacts
        $text = preg_replace('/(?:CHAPTER|Unit|UNIT)\s*\d+/i', '', $text);
        $text = preg_replace('/\d+\s*(?:CHAPTER|Unit|UNIT)/i', '', $text);
        $text = preg_replace('/Page\s*\d+/i', '', $text);

        // Remove figure/table references and activity labels
        $text = preg_replace('/\(see Figure.*?\)/i', '', $text);
        $text = preg_replace('/\(Figure.*?\)/i', '', $text);
        $text = preg_replace('/\[Figure.*?\]/i', '', $text);
        $text = preg_replace('/Activity\s*\d+[.:]?/i', '', $text);
        $text = preg_replace('/Example\s*\d+[.:]?/i', '', $text);
        $text = preg_replace('/Table\s*\d+[.:]?/i', '', $text);

        // Remove common educational metadata
        $text = preg_replace('/Click to mark|Do you know\?|Key Points|Learning Outcomes|Summary/i', '', $text);

        // Replace chemical equations / arrows with a period to break run-ons
        $text = preg_replace('/.*[→=].*/', ' . ', $text);

        // Normalize whitespace
        $text = preg_replace('/\s+/', ' ', $text);

        return trim($text);
    }

    // ==========================================
    // ALGORITHMIC METHODS (FALLBACK)
    // ==========================================

    /**
     * Generate quiz questions from document text using algorithmic patterns.
     */
    public function generateQuestionsAlgorithmically(string $text, int $count = 5): array
    {
        $sentences = $this->splitIntoSentences($text);

        // Build term categories from the document for better distractors
        $this->buildTermCategories($text);

        $questions = [];
        $usedSentences = [];
        $attempts = 0;
        $maxAttempts = count($sentences) * 2;

        // Try pattern-based question generation first
        foreach ($sentences as $sentence) {
            if (count($questions) >= $count || $attempts >= $maxAttempts) {
                break;
            }
            $attempts++;

            if ($this->isSimilarToUsed($sentence, $usedSentences)) {
                continue;
            }

            $question = $this->generatePatternBasedQuestion($sentence);

            if ($question !== null) {
                $questions[] = $question;
                $usedSentences[] = $sentence;
            }
        }

        // If we need more questions, try fact extraction approach
        if (count($questions) < $count) {
            $rankedSentences = $this->rankSentencesByFactContent($sentences);

            foreach ($rankedSentences as $sentence) {
                if (count($questions) >= $count) {
                    break;
                }

                if ($this->isSimilarToUsed($sentence, $usedSentences)) {
                    continue;
                }

                $question = $this->generateFactBasedQuestion($sentence);

                if ($question !== null) {
                    $questions[] = $question;
                    $usedSentences[] = $sentence;
                }
            }
        }

        return $questions;
    }

    /**
     * Split text into sentences.
     *
     * @return array<string>
     */
    protected function splitIntoSentences(string $text): array
    {
        // Split on sentence-ending punctuation
        $sentences = preg_split('/(?<=[.!?])\s+/', $text, -1, PREG_SPLIT_NO_EMPTY);

        // Filter and clean
        $sentences = array_filter($sentences, function ($s) {
            $s = trim($s);

            // Must be reasonable length
            if (strlen($s) <= 30 || strlen($s) >= 400) {
                return false;
            }

            // Filter out conversational/instructional starts
            if (preg_match('/^(You|We|I|Surely|Let us|Note that|Click to|In this|Recall)/i', $s)) {
                return false;
            }

            // Filter out questions
            if (str_ends_with($s, '?')) {
                return false;
            }

            return true;
        });

        return array_values($sentences);
    }

    /**
     * Build categories of similar terms from the document.
     */
    protected function buildTermCategories(string $text): void
    {
        $this->termCategories = [
            'proper_nouns' => [],
            'years' => [],
            'numbers' => [],
            'places' => [],
            'concepts' => [],
        ];

        // Extract proper nouns (names, places, organizations)
        preg_match_all('/\b([A-Z][a-z]+(?:\s+[A-Z][a-z]+){0,3})\b/', $text, $matches);
        $this->termCategories['proper_nouns'] = array_unique($matches[1]);

        // Extract years
        preg_match_all('/\b(1[0-9]{3}|20[0-2][0-9])\b/', $text, $matches);
        $this->termCategories['years'] = array_unique($matches[1]);

        // Extract numbers with units
        preg_match_all('/\b(\d+(?:,\d{3})*(?:\.\d+)?)\s*(million|billion|thousand|percent|%|km|miles|meters|feet|kg|pounds|dollars|euros)?\b/i', $text, $matches, PREG_SET_ORDER);
        foreach ($matches as $match) {
            $num = $match[1].(isset($match[2]) ? ' '.$match[2] : '');
            $this->termCategories['numbers'][] = trim($num);
        }
        $this->termCategories['numbers'] = array_unique($this->termCategories['numbers']);

        // Extract concepts (nouns that appear multiple times)
        preg_match_all('/\b([a-z]{5,})\b/i', $text, $matches);
        $wordCounts = array_count_values(array_map('strtolower', $matches[1]));
        arsort($wordCounts);
        $this->termCategories['concepts'] = array_slice(array_keys($wordCounts), 0, 50);
    }

    /**
     * Generate a question using pattern matching.
     *
     * @return array{content: string, type: string, options: array<string>, correct_answer: array<string>, points: int}|null
     */
    protected function generatePatternBasedQuestion(string $sentence): ?array
    {
        $sentence = trim($sentence);

        foreach ($this->questionTemplates as $type => $config) {
            if (preg_match($config['pattern'], $sentence, $matches)) {
                $answer = trim($matches[$config['answerGroup']] ?? '');

                // Skip if answer is too short or a stop word
                if (strlen($answer) < 2 || $this->isStopWord($answer)) {
                    continue;
                }

                // Build the question
                $question = $this->buildQuestionFromTemplate($config, $matches);

                if ($question === null) {
                    continue;
                }

                // Generate distractors
                $distractors = $this->generateSmartDistractors($answer, $type, $sentence);

                if (count($distractors) < 3) {
                    continue;
                }

                // Combine and shuffle options
                $options = array_merge([$answer], array_slice($distractors, 0, 3));
                shuffle($options);

                return [
                    'content' => $question,
                    'type' => 'mcq',
                    'options' => array_values($options),
                    'correct_answer' => [$answer],
                    'points' => 1,
                ];
            }
        }

        return null;
    }

    /**
     * Build a question string from a template and matches.
     */
    protected function buildQuestionFromTemplate(array $config, array $matches): ?string
    {
        $template = $config['template'];

        // Replace placeholders with matched values
        $replacements = [
            '{subject}' => $matches[$config['subjectGroup'] ?? 0] ?? '',
            '{verb}' => $matches[$config['verbGroup'] ?? 0] ?? '',
            '{object}' => $matches[$config['objectGroup'] ?? 0] ?? '',
            '{action}' => $matches[$config['actionGroup'] ?? 0] ?? '',
            '{relation}' => $matches[$config['relationGroup'] ?? 0] ?? '',
            '{role}' => $matches[$config['roleGroup'] ?? 0] ?? '',
            '{place}' => $matches[$config['placeGroup'] ?? 0] ?? '',
            '{measure}' => $matches[$config['measureGroup'] ?? 0] ?? '',
        ];

        $question = str_replace(array_keys($replacements), array_values($replacements), $template);

        // Clean up any remaining empty placeholders
        $question = preg_replace('/\{[^}]+\}/', '', $question);
        $question = preg_replace('/\s+/', ' ', trim($question));

        // Validate question is reasonable
        if (strlen($question) < 10 || strlen($question) > 200) {
            return null;
        }

        return $question;
    }

    /**
     * Generate a question based on extracting key facts.
     *
     * @return array{content: string, type: string, options: array<string>, correct_answer: array<string>, points: int}|null
     */
    protected function generateFactBasedQuestion(string $sentence): ?array
    {
        $sentence = trim($sentence);

        // Try to extract a factual element to ask about
        $fact = $this->extractKeyFact($sentence);

        if ($fact === null) {
            return null;
        }

        $question = $fact['question'];
        $answer = $fact['answer'];
        $factType = $fact['type'];

        // Generate distractors
        $distractors = $this->generateSmartDistractors($answer, $factType, $sentence);

        if (count($distractors) < 3) {
            return null;
        }

        // Combine and shuffle options
        $options = array_merge([$answer], array_slice($distractors, 0, 3));
        shuffle($options);

        return [
            'content' => $question,
            'type' => 'mcq',
            'options' => array_values($options),
            'correct_answer' => [$answer],
            'points' => 1,
        ];
    }

    /**
     * Extract a key fact from a sentence and form a question.
     *
     * @return array{question: string, answer: string, type: string}|null
     */
    protected function extractKeyFact(string $sentence): ?array
    {
        // Try to find a year and ask "When" question
        if (preg_match('/(.+?)\s+(?:in|on|during)\s+(\d{4}|\w+\s+\d{1,2},?\s+\d{4})(.*)$/i', $sentence, $matches)) {
            $subject = trim($matches[1]);
            $year = trim($matches[2]);

            // Make sure we have a meaningful subject
            if (strlen($subject) > 10) {
                return [
                    'question' => 'When did '.$this->lowercaseFirst($subject).'?',
                    'answer' => $year,
                    'type' => 'when_event',
                ];
            }
        }

        // Try to find a proper noun as subject and ask "Who/What" question
        if (preg_match('/^([A-Z][a-z]+(?:\s+[A-Z][a-z]+){0,2})\s+(is|are|was|were|has|have|had)\s+(.+?)\.?$/i', $sentence, $matches)) {
            $subject = trim($matches[1]);
            $verb = trim($matches[2]);
            $predicate = trim($matches[3]);

            // Check if predicate is substantial
            if (strlen($predicate) > 5 && strlen($predicate) < 100) {
                // Determine if subject is a person or thing
                $questionWord = $this->isLikelyPerson($subject) ? 'Who' : 'What';

                return [
                    'question' => $questionWord.' '.$verb.' '.$predicate.'?',
                    'answer' => $subject,
                    'type' => 'who_what',
                ];
            }
        }

        // Try to find a number/measurement
        if (preg_match('/(.+?)\s+(?:is|are|was|were|has|have)\s+(?:about\s+)?(\d+(?:,\d{3})*(?:\.\d+)?)\s*(million|billion|thousand|percent|%|km|miles|meters|feet|kg|pounds|dollars|euros|years old)/i', $sentence, $matches)) {
            $subject = trim($matches[1]);
            $number = trim($matches[2].' '.$matches[3]);

            if (strlen($subject) > 5) {
                return [
                    'question' => 'How much/many '.$this->lowercaseFirst($subject).'?',
                    'answer' => $number,
                    'type' => 'measurement',
                ];
            }
        }

        return null;
    }

    /**
     * Generate smart distractors based on the answer type.
     *
     * @return array<string>
     */
    protected function generateSmartDistractors(string $correctAnswer, string $answerType, string $sentence): array
    {
        $distractors = [];

        // Generate type-specific distractors
        switch ($answerType) {
            case 'when_event':
                $distractors = $this->generateYearDistractors($correctAnswer);
                break;

            case 'who_action':
            case 'who_what':
                $distractors = $this->generateNameDistractors($correctAnswer);
                break;

            case 'where_located':
                $distractors = $this->generatePlaceDistractors($correctAnswer);
                break;

            case 'measurement':
                $distractors = $this->generateNumberDistractors($correctAnswer);
                break;

            default:
                $distractors = $this->generateConceptDistractors($correctAnswer, $sentence);
        }

        // If we don't have enough, supplement from document terms
        if (count($distractors) < 3) {
            $supplemental = $this->getSupplementalDistractors($correctAnswer, $sentence);
            $distractors = array_merge($distractors, $supplemental);
        }

        // Remove duplicates and the correct answer
        $distractors = array_filter(array_unique($distractors), function ($d) use ($correctAnswer) {
            return strcasecmp(trim($d), trim($correctAnswer)) !== 0 && strlen(trim($d)) > 1;
        });

        return array_values(array_slice($distractors, 0, 5));
    }

    /**
     * Generate year-based distractors.
     *
     * @return array<string>
     */
    protected function generateYearDistractors(string $year): array
    {
        $distractors = [];

        // First, try to use other years from the document
        foreach ($this->termCategories['years'] as $docYear) {
            if ($docYear !== $year) {
                $distractors[] = $docYear;
            }
        }

        // If not enough, generate plausible years
        if (count($distractors) < 4 && preg_match('/\d{4}/', $year, $match)) {
            $baseYear = (int) $match[0];
            $variations = [$baseYear - 10, $baseYear - 5, $baseYear + 5, $baseYear + 10, $baseYear - 1, $baseYear + 1];

            foreach ($variations as $newYear) {
                if ($newYear > 1000 && $newYear <= 2025 && $newYear !== $baseYear) {
                    $distractors[] = (string) $newYear;
                }
            }
        }

        return array_unique($distractors);
    }

    /**
     * Generate name-based distractors.
     *
     * @return array<string>
     */
    protected function generateNameDistractors(string $name): array
    {
        $distractors = [];

        foreach ($this->termCategories['proper_nouns'] as $noun) {
            if (strcasecmp($noun, $name) !== 0 && strlen($noun) > 2) {
                $distractors[] = $noun;
            }
        }

        return $distractors;
    }

    /**
     * Generate place-based distractors.
     *
     * @return array<string>
     */
    protected function generatePlaceDistractors(string $place): array
    {
        $distractors = [];

        // Use proper nouns from document that might be places
        foreach ($this->termCategories['proper_nouns'] as $noun) {
            if (strcasecmp($noun, $place) !== 0) {
                $distractors[] = $noun;
            }
        }

        return $distractors;
    }

    /**
     * Generate number-based distractors.
     *
     * @return array<string>
     */
    protected function generateNumberDistractors(string $number): array
    {
        $distractors = [];

        // Use other numbers from the document
        foreach ($this->termCategories['numbers'] as $docNum) {
            if ($docNum !== $number) {
                $distractors[] = $docNum;
            }
        }

        // Generate variations if needed
        if (count($distractors) < 4 && preg_match('/^(\d+(?:,\d{3})*(?:\.\d+)?)\s*(.*)$/i', $number, $match)) {
            $baseNum = (float) str_replace(',', '', $match[1]);
            $unit = $match[2] ?? '';

            $multipliers = [0.5, 0.75, 1.25, 1.5, 2, 0.8, 1.2];
            foreach ($multipliers as $mult) {
                $newNum = round($baseNum * $mult);
                if ($newNum !== $baseNum && $newNum > 0) {
                    $formatted = number_format($newNum);
                    $distractors[] = trim($formatted.' '.$unit);
                }
            }
        }

        return array_unique($distractors);
    }

    /**
     * Generate concept-based distractors.
     *
     * @return array<string>
     */
    protected function generateConceptDistractors(string $answer, string $sentence): array
    {
        $distractors = [];

        // Find similar-length terms from document
        $answerLen = strlen($answer);

        foreach ($this->termCategories['concepts'] as $concept) {
            if (strcasecmp($concept, $answer) !== 0) {
                $lengthDiff = abs(strlen($concept) - $answerLen);
                if ($lengthDiff < 15) {
                    $distractors[] = ucfirst($concept);
                }
            }
        }

        // Add proper nouns
        foreach ($this->termCategories['proper_nouns'] as $noun) {
            if (strcasecmp($noun, $answer) !== 0 && stripos($sentence, $noun) === false) {
                $distractors[] = $noun;
            }
        }

        return $distractors;
    }

    /**
     * Get supplemental distractors from document terms.
     *
     * @return array<string>
     */
    protected function getSupplementalDistractors(string $correctAnswer, string $sentence): array
    {
        $distractors = [];

        // Gather terms from all categories
        $allTerms = array_merge(
            $this->termCategories['proper_nouns'],
            $this->termCategories['concepts'],
            $this->termCategories['numbers']
        );

        foreach ($allTerms as $term) {
            if (count($distractors) >= 5) {
                break;
            }

            if (strcasecmp($term, $correctAnswer) !== 0
                && stripos($sentence, $term) === false
                && strlen($term) > 2
            ) {
                $distractors[] = $term;
            }
        }

        return $distractors;
    }

    /**
     * Rank sentences by their factual content (useful for question generation).
     *
     * @param  array<string>  $sentences
     * @return array<string>
     */
    protected function rankSentencesByFactContent(array $sentences): array
    {
        $scored = [];

        foreach ($sentences as $sentence) {
            $score = 0;

            // Contains a year
            if (preg_match('/\b(1[0-9]{3}|20[0-2][0-9])\b/', $sentence)) {
                $score += 3;
            }

            // Contains a number with units
            if (preg_match('/\d+\s*(million|billion|percent|%|km|miles)/', $sentence)) {
                $score += 3;
            }

            // Contains proper nouns (not at sentence start)
            if (preg_match('/\s[A-Z][a-z]+/', $sentence)) {
                $score += 2;
            }

            // Contains definition patterns
            if (preg_match('/\b(is|are|was|were)\s+(a|an|the)\s+/', $sentence)) {
                $score += 2;
            }

            // Contains factual keywords
            if (preg_match('/\b(founded|invented|discovered|created|established|born|died)\b/i', $sentence)) {
                $score += 2;
            }

            // Penalty for questions
            if (str_contains($sentence, '?')) {
                $score -= 10;
            }

            // Penalty for very short or very long sentences
            $len = strlen($sentence);
            if ($len < 50) {
                $score -= 2;
            }
            if ($len > 300) {
                $score -= 1;
            }

            if ($score > 0) {
                $scored[] = ['sentence' => $sentence, 'score' => $score];
            }
        }

        usort($scored, fn ($a, $b) => $b['score'] <=> $a['score']);

        return array_column($scored, 'sentence');
    }

    /**
     * Check if a word is a stop word.
     */
    protected function isStopWord(string $word): bool
    {
        return in_array(strtolower(trim($word)), $this->stopWords, true);
    }

    /**
     * Check if a name is likely a person (simple heuristic).
     */
    protected function isLikelyPerson(string $name): bool
    {
        // If it's 2-3 capitalized words, likely a person
        $parts = explode(' ', $name);
        if (count($parts) >= 2 && count($parts) <= 3) {
            foreach ($parts as $part) {
                if (! preg_match('/^[A-Z][a-z]+$/', $part)) {
                    return false;
                }
            }

            return true;
        }

        return false;
    }

    /**
     * Lowercase the first character of a string.
     */
    protected function lowercaseFirst(string $str): string
    {
        return lcfirst($str);
    }

    /**
     * Check if a sentence is too similar to already used sentences.
     *
     * @param  array<string>  $usedSentences
     */
    protected function isSimilarToUsed(string $sentence, array $usedSentences): bool
    {
        $sentenceWords = str_word_count(strtolower($sentence), 1);

        foreach ($usedSentences as $used) {
            $usedWords = str_word_count(strtolower($used), 1);

            // Calculate word overlap
            $overlap = count(array_intersect($sentenceWords, $usedWords));
            $minLength = min(count($sentenceWords), count($usedWords));

            if ($minLength > 0 && ($overlap / $minLength) > 0.7) {
                return true;
            }
        }

        return false;
    }
}
