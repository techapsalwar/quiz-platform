<?php

namespace App\Services;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Log;
use PhpOffice\PhpWord\IOFactory as WordIOFactory;
use Smalot\PdfParser\Parser as PdfParser;

class DocumentParserService
{
    /**
     * Extract text content from uploaded document (PDF or DOCX).
     */
    public function extractText(UploadedFile $file): string
    {
        $extension = strtolower($file->getClientOriginalExtension());

        return match ($extension) {
            'pdf' => $this->extractFromPdf($file),
            'docx', 'doc' => $this->extractFromWord($file),
            default => throw new \Exception("Unsupported file type: {$extension}"),
        };
    }

    /**
     * Extract text from PDF file.
     */
    protected function extractFromPdf(UploadedFile $file): string
    {
        try {
            $parser = new PdfParser;
            $pdf = $parser->parseFile($file->getRealPath());

            $text = $pdf->getText();

            if (empty(trim($text))) {
                Log::warning('PDF parser returned empty text, trying per-page extraction');
                // Fallback: try extracting page by page
                $pages = $pdf->getPages();
                $text = '';
                foreach ($pages as $page) {
                    $text .= $page->getText()."\n";
                }
            }

            return $this->cleanText($text);
        } catch (\Exception $e) {
            Log::error('PDF extraction error: '.$e->getMessage());
            throw new \Exception('Failed to extract text from PDF: '.$e->getMessage());
        }
    }

    /**
     * Extract text from Word document (DOCX).
     */
    protected function extractFromWord(UploadedFile $file): string
    {
        $phpWord = WordIOFactory::load($file->getRealPath());

        $text = '';

        foreach ($phpWord->getSections() as $section) {
            foreach ($section->getElements() as $element) {
                $text .= $this->extractTextFromElement($element)."\n";
            }
        }

        return $this->cleanText($text);
    }

    /**
     * Recursively extract text from PHPWord elements.
     */
    protected function extractTextFromElement($element): string
    {
        $text = '';

        if (method_exists($element, 'getText')) {
            $textContent = $element->getText();
            if (is_string($textContent)) {
                $text .= $textContent;
            } elseif (is_object($textContent) && method_exists($textContent, 'getText')) {
                $text .= $textContent->getText();
            }
        }

        if (method_exists($element, 'getElements')) {
            foreach ($element->getElements() as $childElement) {
                $text .= ' '.$this->extractTextFromElement($childElement);
            }
        }

        return $text;
    }

    /**
     * Clean and normalize extracted text.
     */
    protected function cleanText(string $text): string
    {
        // First, normalize newlines - preserve paragraph breaks
        $text = preg_replace("/\r\n/", "\n", $text);  // Windows to Unix
        $text = preg_replace("/\r/", "\n", $text);    // Old Mac to Unix

        // Remove non-printable characters but preserve newlines
        $text = preg_replace('/[^\P{C}\n\t ]+/u', '', $text);

        // Replace multiple spaces/tabs with single space (but preserve newlines)
        $text = preg_replace('/[ \t]+/', ' ', $text);

        // Replace multiple newlines with double newline (paragraph break)
        $text = preg_replace('/\n\n+/', "\n\n", $text);

        // Trim individual lines
        $lines = explode("\n", $text);
        $lines = array_map('trim', $lines);
        $lines = array_filter($lines);  // Remove empty lines

        // Rejoin
        $text = implode("\n", $lines);

        return trim($text);
    }

    /**
     * Split text into sentences.
     *
     * @return array<string>
     */
    public function splitIntoSentences(string $text): array
    {
        // Split on sentence-ending punctuation followed by space and capital letter
        $sentences = preg_split('/(?<=[.!?])\s+(?=[A-Z])/', $text, -1, PREG_SPLIT_NO_EMPTY);

        // Filter out very short sentences
        $sentences = array_filter($sentences, fn ($s) => strlen(trim($s)) > 20);

        return array_values($sentences);
    }
}
