import { useState, useEffect, useCallback } from 'react';
import { Head, router } from '@inertiajs/react';

export default function Take({ quiz }) {
    const [started, setStarted] = useState(false);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [warnings, setWarnings] = useState(0);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [answers, setAnswers] = useState({});
    const [quizEnded, setQuizEnded] = useState(false);

    // Get time limit settings from quiz (with defaults)
    const timeLimitType = quiz.time_limit_type || 'quiz';
    const quizTimeLimit = (quiz.time_limit || 15) * 60; // Convert minutes to seconds
    const firstQuestionTimeLimit = quiz.questions[0]?.time_limit || 30;

    // Timer state - Initialize with correct values to avoid race condition
    const [quizTimeRemaining, setQuizTimeRemaining] = useState(quizTimeLimit);
    const [questionTimeRemaining, setQuestionTimeRemaining] = useState(firstQuestionTimeLimit);

    // Derived values
    const currentQuestion = quiz.questions[currentQuestionIndex];

    // Reset question timer when question changes (for per-question mode)
    useEffect(() => {
        if (started && !quizEnded && timeLimitType === 'question') {
            const newQuestionTimeLimit = quiz.questions[currentQuestionIndex]?.time_limit || 30;
            setQuestionTimeRemaining(newQuestionTimeLimit);
        }
    }, [currentQuestionIndex, started, quizEnded, timeLimitType]);

    // Quiz-level timer countdown
    useEffect(() => {
        if (!started || quizEnded || timeLimitType !== 'quiz') return;

        // Safety check
        if (quizTimeRemaining <= 0 && quizTimeLimit > 0) {
            // If for some reason it initialized to 0 despite our best efforts
            setQuizTimeRemaining(quizTimeLimit);
            return;
        }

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
    }, [started, quizEnded, timeLimitType]); // Removed quizTimeRemaining dep to avoid loop

    // Question-level timer countdown
    useEffect(() => {
        if (!started || quizEnded || timeLimitType !== 'question') return;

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
    }, [started, quizEnded, currentQuestionIndex, timeLimitType]);

    const handleTimeUp = useCallback(() => {
        setQuizEnded(true);
        alert("⏰ Time's up! Your quiz has been automatically submitted.");
        submitQuiz();
    }, [answers, warnings]);

    const handleQuestionTimeUp = useCallback(() => {
        if (currentQuestionIndex < quiz.questions.length - 1) {
            // Move to next question
            setCurrentQuestionIndex(prev => prev + 1);
        } else {
            // Last question - end quiz
            setQuizEnded(true);
            alert("⏰ Quiz complete! Your answers have been submitted.");
            submitQuiz();
        }
    }, [currentQuestionIndex, quiz.questions.length]);

    // Fullscreen and tab detection
    useEffect(() => {
        const handleFullscreenChange = () => {
            setIsFullscreen(!!document.fullscreenElement);
            if (!document.fullscreenElement && started && !quizEnded) {
                setWarnings(w => w + 1);
                alert("⚠️ Warning: You exited fullscreen mode! This incident has been recorded.");
            }
        };

        const handleVisibilityChange = () => {
            if (document.hidden && started && !quizEnded) {
                setWarnings(w => w + 1);
                alert("⚠️ Warning: Tab switching detected! This incident has been recorded.");
            }
        };

        document.addEventListener('fullscreenchange', handleFullscreenChange);
        document.addEventListener('visibilitychange', handleVisibilityChange);

        return () => {
            document.removeEventListener('fullscreenchange', handleFullscreenChange);
            document.removeEventListener('visibilitychange', handleVisibilityChange);
        };
    }, [started, quizEnded]);

    const startQuiz = async () => {
        try {
            if (quiz.type === 'exam') {
                await document.documentElement.requestFullscreen();
            }
            setStarted(true);
        } catch (err) {
            alert("Error attempting to enable fullscreen mode: " + err.message);
        }
    };

    const handleAnswer = (questionId, value) => {
        setAnswers({
            ...answers,
            [questionId]: value
        });
    };

    const submitQuiz = () => {
        console.log("Submitting with answers:", answers, "Warnings:", warnings);
        if (document.fullscreenElement) {
            document.exitFullscreen();
        }
        // In a real app, you'd POST this to the server
        setQuizEnded(true);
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

    // Pre-quiz screen
    if (!started) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-purple-900 to-indigo-800 p-4">
                <Head title={`Take Quiz: ${quiz.title}`} />
                <div className="bg-white p-8 rounded-2xl shadow-2xl max-w-md w-full">
                    <h1 className="text-2xl font-bold mb-2 text-center">{quiz.title}</h1>
                    <p className="text-gray-600 text-center mb-6">{quiz.description}</p>

                    <div className="bg-gray-50 rounded-xl p-4 mb-6 space-y-3">
                        <div className="flex justify-between">
                            <span className="text-gray-600">Questions</span>
                            <span className="font-semibold">{quiz.questions.length}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-600">Time Limit</span>
                            <span className="font-semibold">
                                {timeLimitType === 'quiz'
                                    ? `${quiz.time_limit} minutes total`
                                    : 'Per question'
                                }
                            </span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-600">Mode</span>
                            <span className={`font-semibold ${quiz.type === 'exam' ? 'text-red-600' : 'text-green-600'}`}>
                                {quiz.type === 'exam' ? '🔒 Proctored' : '📝 Practice'}
                            </span>
                        </div>
                    </div>

                    {quiz.type === 'exam' && (
                        <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
                            <p className="text-red-700 font-semibold mb-2">⚠️ Proctoring Rules:</p>
                            <ul className="text-sm text-red-600 space-y-1">
                                <li>• Quiz runs in fullscreen mode</li>
                                <li>• Tab switching will be recorded</li>
                                <li>• Exiting fullscreen will be flagged</li>
                            </ul>
                        </div>
                    )}

                    {timeLimitType === 'question' && (
                        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
                            <p className="text-blue-700 text-sm">
                                <strong>⏱️ Timed Questions:</strong> Each question has its own time limit.
                                Questions will automatically advance when time runs out.
                            </p>
                        </div>
                    )}

                    <button
                        onClick={startQuiz}
                        className="w-full bg-purple-600 text-white px-6 py-4 rounded-xl font-bold hover:bg-purple-700 transition-colors text-lg"
                    >
                        Start Quiz →
                    </button>
                </div>
            </div>
        );
    }

    // Quiz ended screen
    if (quizEnded) {
        const answeredCount = Object.keys(answers).length;
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-green-800 to-teal-700 p-4">
                <Head title="Quiz Submitted" />
                <div className="bg-white p-8 rounded-2xl shadow-2xl max-w-md w-full text-center">
                    <div className="text-6xl mb-4">✅</div>
                    <h1 className="text-2xl font-bold mb-2">Quiz Submitted!</h1>
                    <p className="text-gray-600 mb-6">Your answers have been recorded.</p>

                    <div className="bg-gray-50 rounded-xl p-4 mb-6 space-y-2 text-left">
                        <div className="flex justify-between">
                            <span className="text-gray-600">Questions Answered</span>
                            <span className="font-semibold">{answeredCount} / {quiz.questions.length}</span>
                        </div>
                        {warnings > 0 && (
                            <div className="flex justify-between">
                                <span className="text-gray-600">Warnings</span>
                                <span className="font-semibold text-red-600">{warnings}</span>
                            </div>
                        )}
                    </div>

                    <a
                        href="/dashboard"
                        className="block w-full bg-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-purple-700 transition-colors"
                    >
                        Back to Dashboard
                    </a>
                </div>
            </div>
        );
    }

    // Active quiz screen
    const displayTime = timeLimitType === 'quiz' ? quizTimeRemaining : questionTimeRemaining;
    const totalTime = timeLimitType === 'quiz' ? quizTimeLimit : (currentQuestion?.time_limit || 30);

    return (
        <div className="min-h-screen bg-gray-100">
            <Head title={`Taking: ${quiz.title}`} />

            {/* Timer Bar - Fixed at top */}
            <div className="fixed top-0 left-0 right-0 bg-white shadow-md z-50">
                <div className="max-w-4xl mx-auto px-6 py-3 flex justify-between items-center">
                    <div>
                        <h2 className="font-bold text-lg">{quiz.title}</h2>
                        <div className="flex gap-4 text-sm">
                            <span className="text-gray-500">
                                Question {currentQuestionIndex + 1} of {quiz.questions.length}
                            </span>
                            {warnings > 0 && (
                                <span className="text-red-500 font-semibold">⚠️ {warnings} warning{warnings !== 1 ? 's' : ''}</span>
                            )}
                        </div>
                    </div>

                    {/* Timer Display */}
                    <div className={`flex items-center gap-2 ${getTimerColor(displayTime, totalTime)}`}>
                        <span className="text-sm text-gray-500">
                            {timeLimitType === 'quiz' ? 'Quiz Time' : 'Question Time'}
                        </span>
                        <div className={`font-mono text-3xl font-bold ${getTimerColor(displayTime, totalTime)}`}>
                            {formatTime(displayTime)}
                        </div>
                    </div>
                </div>

                {/* Progress bar */}
                <div className="h-1 bg-gray-200">
                    <div
                        className={`h-full transition-all duration-1000 ${displayTime / totalTime <= 0.1 ? 'bg-red-500' :
                            displayTime / totalTime <= 0.25 ? 'bg-orange-500' : 'bg-purple-500'
                            }`}
                        style={{ width: `${(displayTime / totalTime) * 100}%` }}
                    />
                </div>
            </div>

            {/* Main Content */}
            <div className="pt-24 pb-8 px-6">
                <div className="max-w-3xl mx-auto">
                    {/* Question Card */}
                    <div className="bg-white p-8 rounded-2xl shadow-lg">
                        {/* Question Number Badge */}
                        <div className="flex justify-between items-start mb-6">
                            <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-medium">
                                Question {currentQuestionIndex + 1}
                            </span>
                            {timeLimitType === 'question' && (
                                <span className="text-sm text-gray-500">
                                    {currentQuestion.points || 1} point{(currentQuestion.points || 1) !== 1 ? 's' : ''}
                                </span>
                            )}
                        </div>

                        {/* Question Text */}
                        <h3 className="text-2xl font-medium mb-8">{currentQuestion.content}</h3>

                        {/* Options */}
                        <div className="space-y-3">
                            {currentQuestion.type === 'mcq' ? (
                                currentQuestion.options.map((opt, idx) => {
                                    const isSelected = answers[currentQuestion.id] === opt;
                                    return (
                                        <label
                                            key={idx}
                                            className={`flex items-center gap-4 p-4 border-2 rounded-xl cursor-pointer transition-all ${isSelected
                                                ? 'border-purple-500 bg-purple-50'
                                                : 'border-gray-200 hover:border-purple-300 hover:bg-gray-50'
                                                }`}
                                        >
                                            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${isSelected ? 'border-purple-500 bg-purple-500' : 'border-gray-300'
                                                }`}>
                                                {isSelected && <span className="text-white text-sm">✓</span>}
                                            </div>
                                            <input
                                                type="radio"
                                                name={`question_${currentQuestion.id}`}
                                                value={opt}
                                                checked={isSelected}
                                                onChange={() => handleAnswer(currentQuestion.id, opt)}
                                                className="hidden"
                                            />
                                            <span className="text-lg">{opt}</span>
                                        </label>
                                    );
                                })
                            ) : (
                                <input
                                    type="text"
                                    className="w-full border-2 border-gray-200 p-4 rounded-xl text-lg focus:border-purple-500 focus:ring-0"
                                    placeholder="Type your answer here..."
                                    value={answers[currentQuestion.id] || ''}
                                    onChange={(e) => handleAnswer(currentQuestion.id, e.target.value)}
                                />
                            )}
                        </div>
                    </div>

                    {/* Navigation - Only show for quiz-level timing */}
                    {timeLimitType === 'quiz' && (
                        <div className="flex justify-between mt-6">
                            <button
                                onClick={() => setCurrentQuestionIndex(Math.max(0, currentQuestionIndex - 1))}
                                disabled={currentQuestionIndex === 0}
                                className="px-6 py-3 border-2 border-gray-300 rounded-xl text-gray-600 disabled:opacity-40 hover:bg-gray-50 transition-colors"
                            >
                                ← Previous
                            </button>

                            {currentQuestionIndex < quiz.questions.length - 1 ? (
                                <button
                                    onClick={() => setCurrentQuestionIndex(currentQuestionIndex + 1)}
                                    className="px-6 py-3 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition-colors"
                                >
                                    Next →
                                </button>
                            ) : (
                                <button
                                    onClick={submitQuiz}
                                    className="px-6 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors font-semibold"
                                >
                                    Submit Quiz ✓
                                </button>
                            )}
                        </div>
                    )}

                    {/* Question dots for quiz-level timing */}
                    {timeLimitType === 'quiz' && (
                        <div className="flex justify-center gap-2 mt-6 flex-wrap">
                            {quiz.questions.map((q, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setCurrentQuestionIndex(idx)}
                                    className={`w-8 h-8 rounded-full text-sm font-medium transition-colors ${idx === currentQuestionIndex
                                        ? 'bg-purple-600 text-white'
                                        : answers[q.id]
                                            ? 'bg-green-500 text-white'
                                            : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                                        }`}
                                >
                                    {idx + 1}
                                </button>
                            ))}
                        </div>
                    )}

                    {/* Info for per-question mode */}
                    {timeLimitType === 'question' && (
                        <div className="mt-6 text-center text-gray-500 text-sm">
                            Question will automatically advance when time runs out
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
