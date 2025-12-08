import { useState, useEffect, useCallback } from 'react';
import { Head, router } from '@inertiajs/react';

export default function Take({ assignment, attempt, quiz }) {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [answers, setAnswers] = useState({});
    const [quizEnded, setQuizEnded] = useState(false);
    const [startTime] = useState(Date.now());

    // Get time limit settings from quiz
    const timeLimitType = quiz.time_limit_type || 'quiz';
    const quizTimeLimit = (quiz.time_limit || 15) * 60; // Convert minutes to seconds
    const firstQuestionTimeLimit = quiz.questions[0]?.time_limit || 30;

    // Timer state
    const [quizTimeRemaining, setQuizTimeRemaining] = useState(quizTimeLimit);
    const [questionTimeRemaining, setQuestionTimeRemaining] = useState(firstQuestionTimeLimit);

    const currentQuestion = quiz.questions[currentQuestionIndex];

    // Reset question timer when question changes
    useEffect(() => {
        if (!quizEnded && timeLimitType === 'question') {
            const newQuestionTimeLimit = quiz.questions[currentQuestionIndex]?.time_limit || 30;
            setQuestionTimeRemaining(newQuestionTimeLimit);
        }
    }, [currentQuestionIndex, quizEnded, timeLimitType]);

    // Quiz-level timer countdown
    useEffect(() => {
        if (quizEnded || timeLimitType !== 'quiz') return;

        const timer = setInterval(() => {
            setQuizTimeRemaining(prev => {
                if (prev <= 1) {
                    clearInterval(timer);
                    handleTimeUp();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [quizEnded, timeLimitType]);

    // Question-level timer countdown
    useEffect(() => {
        if (quizEnded || timeLimitType !== 'question') return;

        const timer = setInterval(() => {
            setQuestionTimeRemaining(prev => {
                if (prev <= 1) {
                    clearInterval(timer);
                    handleQuestionTimeUp();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [quizEnded, currentQuestionIndex, timeLimitType]);

    const handleTimeUp = useCallback(() => {
        setQuizEnded(true);
        submitQuiz();
    }, [answers]);

    const handleQuestionTimeUp = useCallback(() => {
        if (currentQuestionIndex < quiz.questions.length - 1) {
            setCurrentQuestionIndex(prev => prev + 1);
        } else {
            setQuizEnded(true);
            submitQuiz();
        }
    }, [currentQuestionIndex, quiz.questions.length]);

    const handleAnswer = (questionId, value) => {
        setAnswers({
            ...answers,
            [questionId]: value
        });
    };

    const submitQuiz = () => {
        const timeTaken = Math.round((Date.now() - startTime) / 1000);
        const responses = quiz.questions.map(q => ({
            question_id: q.id,
            answer: answers[q.id] || null
        }));

        router.post(`/assignments/${assignment.id}/submit/${attempt.id}`, {
            responses,
            time_taken: timeTaken
        });
    };

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const getTimerColor = (seconds, total) => {
        const ratio = seconds / total;
        if (ratio <= 0.1) return 'text-red-600 animate-pulse';
        if (ratio <= 0.25) return 'text-orange-500';
        return 'text-gray-800';
    };

    const displayTime = timeLimitType === 'quiz' ? quizTimeRemaining : questionTimeRemaining;
    const totalTime = timeLimitType === 'quiz' ? quizTimeLimit : (currentQuestion?.time_limit || 30);

    return (
        <div className="min-h-screen bg-gray-100">
            <Head title={`${assignment.title}`} />

            {/* Timer Bar */}
            <div className="fixed top-0 left-0 right-0 bg-white shadow-md z-50">
                <div className="max-w-4xl mx-auto px-6 py-3 flex justify-between items-center">
                    <div>
                        <h2 className="font-bold text-lg">{assignment.title}</h2>
                        <span className="text-gray-500 text-sm">
                            Question {currentQuestionIndex + 1} of {quiz.questions.length}
                        </span>
                    </div>

                    <div className={`flex items-center gap-2 ${getTimerColor(displayTime, totalTime)}`}>
                        <span className="text-sm text-gray-500">
                            {timeLimitType === 'quiz' ? 'Time Left' : 'Question'}
                        </span>
                        <div className={`font-mono text-3xl font-bold ${getTimerColor(displayTime, totalTime)}`}>
                            {formatTime(displayTime)}
                        </div>
                    </div>
                </div>

                <div className="h-1 bg-gray-200">
                    <div
                        className={`h-full transition-all duration-1000 ${displayTime / totalTime <= 0.1 ? 'bg-red-500' :
                            displayTime / totalTime <= 0.25 ? 'bg-orange-500' : 'bg-amber-500'
                            }`}
                        style={{ width: `${(displayTime / totalTime) * 100}%` }}
                    />
                </div>
            </div>

            {/* Question Content */}
            <div className="pt-24 pb-32 px-4">
                <div className="max-w-3xl mx-auto">
                    {/* Question Navigator */}
                    <div className="flex flex-wrap gap-2 mb-6 justify-center">
                        {quiz.questions.map((q, index) => (
                            <button
                                key={q.id}
                                onClick={() => setCurrentQuestionIndex(index)}
                                className={`w-10 h-10 rounded-lg font-semibold transition-all ${
                                    index === currentQuestionIndex
                                        ? 'bg-amber-500 text-white'
                                        : answers[q.id]
                                            ? 'bg-green-500 text-white'
                                            : 'bg-white text-gray-700 border border-gray-300 hover:border-amber-400'
                                }`}
                            >
                                {index + 1}
                            </button>
                        ))}
                    </div>

                    {/* Question Card */}
                    <div className="bg-white rounded-xl shadow-lg p-6">
                        <div className="flex items-center gap-2 mb-4">
                            <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-sm font-semibold">
                                Q{currentQuestionIndex + 1}
                            </span>
                            <span className="text-gray-400 text-sm">{currentQuestion.points} point(s)</span>
                        </div>

                        <p className="text-xl font-medium mb-6">{currentQuestion.content}</p>

                        {/* MCQ Options */}
                        {currentQuestion.type === 'mcq' && (
                            <div className="space-y-3">
                                {currentQuestion.options?.map((option, idx) => {
                                    const isSelected = answers[currentQuestion.id] === option;
                                    return (
                                        <button
                                            key={idx}
                                            onClick={() => handleAnswer(currentQuestion.id, option)}
                                            className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                                                isSelected
                                                    ? 'border-amber-500 bg-amber-50'
                                                    : 'border-gray-200 hover:border-amber-300 hover:bg-gray-50'
                                            }`}
                                        >
                                            <div className="flex items-center gap-3">
                                                <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-semibold ${
                                                    isSelected
                                                        ? 'border-amber-500 bg-amber-500 text-white'
                                                        : 'border-gray-300'
                                                }`}>
                                                    {String.fromCharCode(65 + idx)}
                                                </div>
                                                <span className={isSelected ? 'font-medium' : ''}>{option}</span>
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>
                        )}

                        {/* True/False */}
                        {currentQuestion.type === 'true_false' && (
                            <div className="flex gap-4">
                                {['True', 'False'].map(option => {
                                    const isSelected = answers[currentQuestion.id] === option;
                                    return (
                                        <button
                                            key={option}
                                            onClick={() => handleAnswer(currentQuestion.id, option)}
                                            className={`flex-1 p-4 rounded-lg border-2 font-semibold transition-all ${
                                                isSelected
                                                    ? 'border-amber-500 bg-amber-50 text-amber-700'
                                                    : 'border-gray-200 hover:border-amber-300'
                                            }`}
                                        >
                                            {option}
                                        </button>
                                    );
                                })}
                            </div>
                        )}

                        {/* Fill in Blank */}
                        {currentQuestion.type === 'fill_blank' && (
                            <input
                                type="text"
                                className="w-full border-2 border-gray-200 rounded-lg p-4 focus:border-amber-500 focus:outline-none"
                                placeholder="Type your answer..."
                                value={answers[currentQuestion.id] || ''}
                                onChange={(e) => handleAnswer(currentQuestion.id, e.target.value)}
                            />
                        )}
                    </div>
                </div>
            </div>

            {/* Navigation Footer */}
            <div className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg">
                <div className="max-w-3xl mx-auto px-6 py-4 flex justify-between items-center">
                    <button
                        onClick={() => setCurrentQuestionIndex(prev => prev - 1)}
                        disabled={currentQuestionIndex === 0}
                        className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        ← Previous
                    </button>

                    <div className="text-sm text-gray-500">
                        {Object.keys(answers).length} of {quiz.questions.length} answered
                    </div>

                    {currentQuestionIndex < quiz.questions.length - 1 ? (
                        <button
                            onClick={() => setCurrentQuestionIndex(prev => prev + 1)}
                            className="px-6 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 font-semibold"
                        >
                            Next →
                        </button>
                    ) : (
                        <button
                            onClick={submitQuiz}
                            className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold"
                        >
                            Submit ✓
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
