<?php

namespace App\Imports;

use App\Models\Question;
use Maatwebsite\Excel\Concerns\ToModel;
use Maatwebsite\Excel\Concerns\WithHeadingRow;

class QuestionsImport implements ToModel, WithHeadingRow
{
    protected $quizId;

    public function __construct($quizId)
    {
        $this->quizId = $quizId;
    }

    public function model(array $row)
    {
        // Skip empty rows
        if (! isset($row['question_text'])) {
            return null;
        }

        $type = strtolower($row['type'] ?? 'mcq');
        $options = null;

        if ($type === 'mcq') {
            $options = [
                'A' => $row['option_a'] ?? null,
                'B' => $row['option_b'] ?? null,
                'C' => $row['option_c'] ?? null,
                'D' => $row['option_d'] ?? null,
            ];
            // Filter out null options
            $options = array_filter($options);
        }

        return new Question([
            'quiz_id' => $this->quizId,
            'content' => $row['question_text'],
            'type' => $type,
            'options' => $options,
            'correct_answer' => $this->parseCorrectAnswer($row['correct_answer'], $type),
            'explanation' => $row['explanation'] ?? null,
            'points' => $row['points'] ?? 1,
        ]);
    }

    private function parseCorrectAnswer($answer, $type)
    {
        if ($type === 'mcq') {
            // If answer is 'A', 'B', etc.
            return [strtoupper($answer)];
        }

        // For True/False or Fill in Blank
        return [$answer];
    }
}
