<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class AiQuizService
{
    protected string $apiKey;

    protected string $baseUrl = 'https://generativelanguage.googleapis.com/v1beta/models/';

    protected string $model;

    public function __construct()
    {
        $this->apiKey = config('services.gemini.api_key');
        $this->model = config('services.gemini.model', 'gemini-2.0-flash');
    }

    public function generateQuestions(string $topic, int $count = 5, string $difficulty = 'medium'): array
    {
        if (empty($this->apiKey)) {
            throw new \Exception('Gemini API Key is missing. Please configure GEMINI_API_KEY in .env');
        }

        $prompt = "Generate {$count} {$difficulty} level multiple-choice questions about '{$topic}'. 
        Return the result strictly as a valid JSON array of objects. 
        Each object must have:
        - 'content' (string, the question text)
        - 'type' (string, must be 'mcq')
        - 'options' (array of strings, exactly 4 options)
        - 'correct_answer' (array containing the single correct option string exactly matching one of the options)
        - 'explanation' (string, brief explanation)
        - 'points' (integer, default 1)
        
        Do not include markdown formatting (like ```json), just the raw JSON array.";

        $response = Http::withHeaders([
            'Content-Type' => 'application/json',
        ])->post("{$this->baseUrl}{$this->model}:generateContent?key={$this->apiKey}", [
            'contents' => [
                [
                    'parts' => [
                        ['text' => $prompt],
                    ],
                ],
            ],
        ]);

        if ($response->failed()) {
            Log::error('Gemini API Error', $response->json());
            throw new \Exception('Failed to generate quiz: '.$response->body());
        }

        $data = $response->json();

        // Extract the text from the response
        $text = $data['candidates'][0]['content']['parts'][0]['text'] ?? '';

        // Clean markdown code blocks if present
        $text = str_replace(['```json', '```'], '', $text);

        $questions = json_decode($text, true);

        if (json_last_error() !== JSON_ERROR_NONE) {
            Log::error('JSON Parse Error', ['error' => json_last_error_msg(), 'text' => $text]);
            throw new \Exception('Failed to parse AI response.');
        }

        return $questions;
    }
}
