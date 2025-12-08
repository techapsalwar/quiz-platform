import { useState, useRef } from 'react';
import axios from 'axios';
import { Head, useForm, Link } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';

export default function Create({ quiz }) {
    const isEditing = !!quiz;

    const { data, setData, post, put, processing, errors } = useForm({
        title: quiz?.title || '',
        description: quiz?.description || '',
        time_limit: quiz?.time_limit || 15,
        time_limit_type: quiz?.time_limit_type || 'quiz',
        type: quiz?.type || 'practice',
        questions: quiz?.questions ? quiz.questions.map(q => ({
            content: q.content,
            type: q.type,
            options: q.options || ['', '', '', ''],
            correct_answer: q.correct_answer || [],
            points: q.points || 1,
            time_limit: q.time_limit || 30
        })) : [
            { content: '', type: 'mcq', options: ['', '', '', ''], correct_answer: [], points: 1, time_limit: 30 }
        ]
    });

    const [aiConfig, setAiConfig] = useState({ topic: '', count: 5, difficulty: 'medium' });
    const [generating, setGenerating] = useState(false);
    const [importing, setImporting] = useState(false);
    const [importMessage, setImportMessage] = useState(null);
    const fileInputRef = useRef(null);

    // Document upload state
    const [documentConfig, setDocumentConfig] = useState({ count: 5 });
    const [parsingDocument, setParsingDocument] = useState(false);
    const [documentMessage, setDocumentMessage] = useState(null);
    const documentInputRef = useRef(null);

    const generateAiQuestions = async () => {
        setGenerating(true);
        try {
            const response = await axios.post('/quizzes/generate', aiConfig);
            const newQuestions = response.data.map(q => ({
                ...q,
                time_limit: q.time_limit || 30,
                points: q.points || 1
            }));
            setData('questions', [...data.questions.filter(q => q.content), ...newQuestions]);
        } catch (error) {
            alert('Failed to generate: ' + (error.response?.data?.error || error.message));
        } finally {
            setGenerating(false);
        }
    };

    const handleDocumentUpload = async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setParsingDocument(true);
        setDocumentMessage(null);

        const formData = new FormData();
        formData.append('file', file);
        formData.append('count', documentConfig.count);

        try {
            const response = await axios.post('/quizzes/parse-document', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            if (response.data.success && response.data.questions?.length > 0) {
                const existingQuestions = data.questions.filter(q => q.content.trim());
                // Preserve time_limit from server response, use 30 as default
                const newQuestions = response.data.questions.map(q => ({
                    ...q,
                    time_limit: q.time_limit || 30,
                    points: q.points || 1
                }));
                setData('questions', [...existingQuestions, ...newQuestions]);
                setDocumentMessage({ 
                    type: 'success', 
                    text: `Generated ${response.data.count} questions from document!` 
                });
            } else {
                setDocumentMessage({ type: 'error', text: 'Could not generate questions from document' });
            }
        } catch (error) {
            setDocumentMessage({ type: 'error', text: error.response?.data?.error || 'Failed to process document' });
        } finally {
            setParsingDocument(false);
            if (documentInputRef.current) documentInputRef.current.value = '';
        }
    };

    const handleExcelImport = async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setImporting(true);
        setImportMessage(null);

        const formData = new FormData();
        formData.append('file', file);

        try {
            const response = await axios.post('/quizzes/parse-import', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            if (response.data.success && response.data.questions?.length > 0) {
                const existingQuestions = data.questions.filter(q => q.content.trim());
                setData('questions', [...existingQuestions, ...response.data.questions]);
                setImportMessage({ type: 'success', text: `Successfully imported ${response.data.count} questions!` });
            } else {
                setImportMessage({ type: 'error', text: 'No valid questions found in file' });
            }
        } catch (error) {
            setImportMessage({ type: 'error', text: error.response?.data?.error || 'Failed to import file' });
        } finally {
            setImporting(false);
            if (fileInputRef.current) fileInputRef.current.value = '';
        }
    };

    const addQuestion = () => {
        setData('questions', [
            ...data.questions,
            { content: '', type: 'mcq', options: ['', '', '', ''], correct_answer: [], points: 1, time_limit: 30 }
        ]);
    };

    const deleteQuestion = (index) => {
        if (data.questions.length <= 1) {
            alert('You need at least one question');
            return;
        }
        setData('questions', data.questions.filter((_, i) => i !== index));
    };

    const updateQuestion = (index, field, value) => {
        const newQuestions = [...data.questions];
        newQuestions[index][field] = value;
        setData('questions', newQuestions);
    };

    const updateOption = (qIndex, oIndex, value) => {
        const newQuestions = [...data.questions];
        newQuestions[qIndex].options[oIndex] = value;
        setData('questions', newQuestions);
    };

    const addOption = (qIndex) => {
        const newQuestions = [...data.questions];
        newQuestions[qIndex].options.push('');
        setData('questions', newQuestions);
    };

    const deleteOption = (qIndex, oIndex) => {
        if (data.questions[qIndex].options.length <= 2) {
            alert('Minimum 2 options required');
            return;
        }
        const newQuestions = [...data.questions];
        const deletedOption = newQuestions[qIndex].options[oIndex];
        newQuestions[qIndex].options = newQuestions[qIndex].options.filter((_, i) => i !== oIndex);
        newQuestions[qIndex].correct_answer = newQuestions[qIndex].correct_answer.filter(a => a !== deletedOption);
        setData('questions', newQuestions);
    };

    const toggleCorrectAnswer = (qIndex, option) => {
        const newQuestions = [...data.questions];
        const currentCorrect = newQuestions[qIndex].correct_answer || [];
        if (currentCorrect.includes(option)) {
            newQuestions[qIndex].correct_answer = currentCorrect.filter(a => a !== option);
        } else {
            newQuestions[qIndex].correct_answer = [option];
        }
        setData('questions', newQuestions);
    };

    const submit = (e) => {
        e.preventDefault();
        if (isEditing) {
            put(`/quizzes/${quiz.id}`);
        } else {
            post('/quizzes');
        }
    };

    const validQuestions = data.questions.filter(q => q.content.trim());

    return (
        <AppLayout>
            <Head title={isEditing ? "Edit Quiz" : "Create Quiz"} />

            <div className="bg-white shadow-sm border-b sticky top-0 z-10">
                <div className="max-w-4xl mx-auto px-6 py-4 flex justify-between items-center">
                    <div>
                        <Link href="/dashboard" className="text-purple-600 hover:underline text-sm">← Dashboard</Link>
                        <h1 className="text-xl font-bold">{isEditing ? "Edit Quiz" : "Create New Quiz"}</h1>
                    </div>
                    <div className="text-sm text-gray-500">
                        {validQuestions.length} question{validQuestions.length !== 1 ? 's' : ''}
                    </div>
                </div>
            </div>

            <div className="max-w-4xl mx-auto px-6 py-8">
                {/* AI Generator - Only Show for Create Mode? Or allow appending? Allow appending. */}
                <div className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white p-6 rounded-xl shadow-lg mb-6">
                    <h2 className="font-bold text-lg mb-1">✨ AI Quiz Generator</h2>
                    <p className="text-purple-100 text-sm mb-4">Powered by Google Gemini</p>
                    <div className="flex flex-wrap gap-3 items-end">
                        <div className="flex-grow min-w-[200px]">
                            <label className="block text-xs text-purple-200 mb-1">Topic</label>
                            <input
                                type="text"
                                className="w-full border-0 p-3 rounded-lg text-gray-900"
                                placeholder="e.g. React Hooks, Python Basics..."
                                value={aiConfig.topic}
                                onChange={e => setAiConfig({ ...aiConfig, topic: e.target.value })}
                            />
                        </div>
                        <div className="w-20">
                            <label className="block text-xs text-purple-200 mb-1">Count</label>
                            <input
                                type="number"
                                min="1"
                                max="20"
                                className="w-full border-0 p-3 rounded-lg text-gray-900"
                                value={aiConfig.count}
                                onChange={e => setAiConfig({ ...aiConfig, count: parseInt(e.target.value) || 5 })}
                            />
                        </div>
                        <div className="w-28">
                            <label className="block text-xs text-purple-200 mb-1">Difficulty</label>
                            <select
                                className="w-full border-0 p-3 rounded-lg text-gray-900"
                                value={aiConfig.difficulty}
                                onChange={e => setAiConfig({ ...aiConfig, difficulty: e.target.value })}
                            >
                                <option value="easy">Easy</option>
                                <option value="medium">Medium</option>
                                <option value="hard">Hard</option>
                            </select>
                        </div>
                        <button
                            type="button"
                            onClick={generateAiQuestions}
                            disabled={generating || !aiConfig.topic}
                            className="bg-white text-purple-600 font-semibold px-6 py-3 rounded-lg hover:bg-purple-50 disabled:opacity-50"
                        >
                            {generating ? 'Generating...' : '🚀 Generate'}
                        </button>
                    </div>
                </div>

                {/* Excel Import */}
                <div className="bg-white border border-gray-200 p-4 rounded-xl mb-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="font-semibold text-gray-800">📊 Import from Spreadsheet</h3>
                            <p className="text-sm text-gray-500">Upload CSV or Excel file with your questions</p>
                        </div>
                        <div className="flex gap-3 items-center">
                            <a
                                href="/templates/quiz-template.csv"
                                className="text-sm text-purple-600 hover:underline"
                                download
                            >
                                📥 Download Template
                            </a>
                            <label className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg cursor-pointer text-sm font-medium">
                                {importing ? 'Importing...' : 'Choose File'}
                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    accept=".xlsx,.xls,.csv"
                                    className="hidden"
                                    onChange={handleExcelImport}
                                    disabled={importing}
                                />
                            </label>
                        </div>
                    </div>
                    {importMessage && (
                        <div className={`mt-3 text-sm p-2 rounded ${importMessage.type === 'error' ? 'bg-red-50 text-red-600' :
                            importMessage.type === 'success' ? 'bg-green-50 text-green-600' :
                                'bg-blue-50 text-blue-600'
                            }`}>
                            {importMessage.text}
                        </div>
                    )}
                </div>

                {/* Document Upload - Generate from PDF/DOCX */}
                <div className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white p-6 rounded-xl shadow-lg mb-6">
                    <h2 className="font-bold text-lg mb-1">📄 Generate from Document</h2>
                    <p className="text-emerald-100 text-sm mb-4">Upload PDF or DOCX file to auto-generate questions from content</p>
                    <div className="flex flex-wrap gap-3 items-end">
                        <div className="w-24">
                            <label className="block text-xs text-emerald-200 mb-1">Questions</label>
                            <input
                                type="number"
                                min="1"
                                max="20"
                                className="w-full border-0 p-3 rounded-lg text-gray-900"
                                value={documentConfig.count}
                                onChange={e => setDocumentConfig({ ...documentConfig, count: parseInt(e.target.value) || 5 })}
                            />
                        </div>
                        <label className={`flex-grow bg-white/20 hover:bg-white/30 border-2 border-dashed border-white/50 rounded-lg p-4 cursor-pointer transition-all ${parsingDocument ? 'opacity-50 cursor-not-allowed' : ''}`}>
                            <div className="flex items-center justify-center gap-3">
                                <span className="text-2xl">📤</span>
                                <div>
                                    <span className="font-semibold block">
                                        {parsingDocument ? 'Processing document...' : 'Choose PDF or DOCX file'}
                                    </span>
                                    <span className="text-xs text-emerald-200">Max 10MB • Questions generated from document content</span>
                                </div>
                            </div>
                            <input
                                ref={documentInputRef}
                                type="file"
                                accept=".pdf,.docx,.doc"
                                className="hidden"
                                onChange={handleDocumentUpload}
                                disabled={parsingDocument}
                            />
                        </label>
                    </div>
                    {documentMessage && (
                        <div className={`mt-3 text-sm p-3 rounded-lg ${documentMessage.type === 'error' ? 'bg-red-500/20 text-white' :
                            'bg-white/20 text-white'
                            }`}>
                            {documentMessage.text}
                        </div>
                    )}
                </div>

                <form onSubmit={submit} className="space-y-6">
                    {/* Quiz Details */}
                    <div className="bg-white rounded-xl shadow-sm border p-6">
                        <h2 className="font-bold text-lg mb-4">Quiz Details</h2>
                        <div className="grid md:grid-cols-2 gap-4 mb-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
                                <input
                                    type="text"
                                    className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-purple-500"
                                    placeholder="My Awesome Quiz"
                                    value={data.title}
                                    onChange={e => setData('title', e.target.value)}
                                />
                                {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title}</p>}
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                                <select
                                    className="w-full border border-gray-300 p-3 rounded-lg"
                                    value={data.type}
                                    onChange={e => setData('type', e.target.value)}
                                >
                                    <option value="practice">Practice</option>
                                    <option value="exam">Exam</option>
                                </select>
                            </div>
                        </div>
                        <div className="mb-4">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                            <textarea
                                className="w-full border border-gray-300 p-3 rounded-lg resize-none"
                                rows="2"
                                placeholder="Optional description..."
                                value={data.description}
                                onChange={e => setData('description', e.target.value)}
                            />
                        </div>
                        <div className="border-t pt-4">
                            <label className="block text-sm font-medium text-gray-700 mb-2">Time Limit</label>
                            <div className="flex gap-4 mb-3">
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="radio"
                                        name="time_limit_type"
                                        checked={data.time_limit_type === 'quiz'}
                                        onChange={() => setData('time_limit_type', 'quiz')}
                                    />
                                    <span className="text-sm">Entire Quiz</span>
                                </label>
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="radio"
                                        name="time_limit_type"
                                        checked={data.time_limit_type === 'question'}
                                        onChange={() => setData('time_limit_type', 'question')}
                                    />
                                    <span className="text-sm">Per Question</span>
                                </label>
                            </div>
                            {data.time_limit_type === 'quiz' && (
                                <div className="flex items-center gap-2">
                                    <input
                                        type="number"
                                        min="1"
                                        className="w-24 border border-gray-300 p-2 rounded-lg"
                                        value={data.time_limit}
                                        onChange={e => setData('time_limit', parseInt(e.target.value) || 15)}
                                    />
                                    <span className="text-sm text-gray-500">minutes</span>
                                </div>
                            )}
                            {data.time_limit_type === 'question' && (
                                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Default Time Per Question</label>
                                    <div className="flex items-center gap-2 mb-3">
                                        <input
                                            type="number"
                                            min="5"
                                            max="600"
                                            className="w-24 border border-gray-300 p-2 rounded-lg"
                                            placeholder="30"
                                            id="default-time-limit"
                                        />
                                        <span className="text-sm text-gray-500">seconds</span>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            const defaultTimeLimit = parseInt(document.getElementById('default-time-limit').value) || 30;
                                            const updatedQuestions = data.questions.map(q => ({
                                                ...q,
                                                time_limit: defaultTimeLimit
                                            }));
                                            setData('questions', updatedQuestions);
                                        }}
                                        className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600"
                                    >
                                        Apply to All Questions
                                    </button>
                                    <p className="text-xs text-gray-600 mt-2">This will update all questions' time limit. You can still edit individual questions below.</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Questions */}
                    <div>
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="font-bold text-lg">Questions</h2>
                            <button
                                type="button"
                                onClick={addQuestion}
                                className="bg-purple-100 text-purple-700 px-4 py-2 rounded-lg hover:bg-purple-200 text-sm font-medium"
                            >
                                + Add Question
                            </button>
                        </div>

                        <div className="space-y-4">
                            {data.questions.map((q, qIndex) => (
                                <div key={qIndex} className="bg-white rounded-xl shadow-sm border overflow-hidden">
                                    <div className="bg-gray-50 px-4 py-3 flex justify-between items-center border-b">
                                        <span className="font-medium text-gray-700">Question {qIndex + 1}</span>
                                        <div className="flex items-center gap-3">
                                            {data.time_limit_type === 'question' && (
                                                <div className="flex items-center gap-1">
                                                    <input
                                                        type="number"
                                                        min="5"
                                                        className="w-16 border border-gray-300 p-1 rounded text-sm text-center"
                                                        value={q.time_limit || 30}
                                                        onChange={e => updateQuestion(qIndex, 'time_limit', parseInt(e.target.value) || 30)}
                                                    />
                                                    <span className="text-xs text-gray-500">sec</span>
                                                </div>
                                            )}
                                            <div className="flex items-center gap-1">
                                                <input
                                                    type="number"
                                                    min="1"
                                                    className="w-12 border border-gray-300 p-1 rounded text-sm text-center"
                                                    value={q.points || 1}
                                                    onChange={e => updateQuestion(qIndex, 'points', parseInt(e.target.value) || 1)}
                                                />
                                                <span className="text-xs text-gray-500">pts</span>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={() => deleteQuestion(qIndex)}
                                                className="text-red-500 hover:text-red-700 p-1"
                                            >
                                                🗑️
                                            </button>
                                        </div>
                                    </div>
                                    <div className="p-4">
                                        <input
                                            type="text"
                                            className="w-full border border-gray-300 p-3 rounded-lg mb-4"
                                            placeholder="Enter your question..."
                                            value={q.content}
                                            onChange={e => updateQuestion(qIndex, 'content', e.target.value)}
                                        />
                                        <div className="space-y-2">
                                            <label className="text-xs font-semibold text-gray-500 uppercase">Options (click to mark correct)</label>
                                            {q.options.map((opt, oIndex) => {
                                                const isCorrect = q.correct_answer?.includes(opt) && opt !== '';
                                                return (
                                                    <div key={oIndex} className="flex gap-2 items-center">
                                                        <button
                                                            type="button"
                                                            onClick={() => opt && toggleCorrectAnswer(qIndex, opt)}
                                                            className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${isCorrect ? 'bg-green-500 border-green-500 text-white' : 'border-gray-300 hover:border-green-400'
                                                                }`}
                                                        >
                                                            {isCorrect ? '✓' : String.fromCharCode(65 + oIndex)}
                                                        </button>
                                                        <input
                                                            type="text"
                                                            className={`flex-grow border p-2 rounded-lg ${isCorrect ? 'border-green-400 bg-green-50' : 'border-gray-300'}`}
                                                            placeholder={`Option ${String.fromCharCode(65 + oIndex)}`}
                                                            value={opt}
                                                            onChange={e => updateOption(qIndex, oIndex, e.target.value)}
                                                        />
                                                        <button
                                                            type="button"
                                                            onClick={() => deleteOption(qIndex, oIndex)}
                                                            className="text-gray-400 hover:text-red-500 p-1"
                                                        >
                                                            ✕
                                                        </button>
                                                    </div>
                                                );
                                            })}
                                            <button
                                                type="button"
                                                className="text-sm text-purple-600 hover:underline mt-2"
                                                onClick={() => addOption(qIndex)}
                                            >
                                                + Add Option
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="flex justify-end gap-4 pt-4">
                        <Link href="/dashboard" className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50">Cancel</Link>
                        <button
                            type="submit"
                            disabled={processing || validQuestions.length === 0}
                            className="bg-purple-600 text-white px-8 py-3 rounded-lg hover:bg-purple-700 disabled:opacity-50 font-semibold"
                        >
                            {processing ? 'Saving...' : (isEditing ? 'Update Quiz' : 'Create Quiz')}
                        </button>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
