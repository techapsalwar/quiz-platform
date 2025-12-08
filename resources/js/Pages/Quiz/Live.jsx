import React, { useState, useEffect } from 'react';
import { Head, Link } from '@inertiajs/react';
import axios from 'axios';

export default function Live({ session }) {
    const [status, setStatus] = useState('waiting'); // waiting, active, ended
    const [currentQuestion, setCurrentQuestion] = useState(null);
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [result, setResult] = useState(null); // { correct, points, correctAnswer }
    const [score, setScore] = useState(0);
    const [correctCount, setCorrectCount] = useState(0);
    const [totalAnswered, setTotalAnswered] = useState(0);
    const [leaderboard, setLeaderboard] = useState([]);

    // Timer State
    const timeLimitType = session.quiz.time_limit_type || 'quiz';
    const quizTimeLimit = (session.quiz.time_limit || 15) * 60;
    const [timeLeft, setTimeLeft] = useState(quizTimeLimit);
    const [totalTime, setTotalTime] = useState(quizTimeLimit);
    const [isTimeUp, setIsTimeUp] = useState(false);

    const [questionStartTime, setQuestionStartTime] = useState(Date.now());

    useEffect(() => {
        const echo = window.getEcho?.();
        if (!echo) {
            console.warn('Echo not available');
            return;
        }

        const channel = echo.join(`quiz.${session.id}`);

        channel.here((users) => {
            console.log('Presence - here:', users);
        });

        channel.listen('.QuizSessionStarted', (e) => setStatus('active'));
        channel.listen('QuizSessionStarted', (e) => setStatus('active'));

        channel.listen('.QuestionChanged', (e) => {
            setCurrentQuestion(e.question);
            setQuestionStartTime(Date.now());
            setSelectedAnswer(null);
            setResult(null);
            setIsTimeUp(false);

            // Reset timer for question mode
            if (timeLimitType === 'question') {
                const limit = e.question.time_limit || 30;
                setTimeLeft(limit);
                setTotalTime(limit);
            }
        });
        channel.listen('QuestionChanged', (e) => {
            setCurrentQuestion(e.question);
            setQuestionStartTime(Date.now());
            setSelectedAnswer(null);
            setResult(null);
            setIsTimeUp(false);

            // Reset timer for question mode
            if (timeLimitType === 'question') {
                const limit = e.question.time_limit || 30;
                setTimeLeft(limit);
                setTotalTime(limit);
            }
        });

        channel.listen('.QuizEnded', (e) => {
            setLeaderboard(e.leaderboard || []);
            setStatus('ended');
        });
        channel.listen('QuizEnded', (e) => {
            setLeaderboard(e.leaderboard || []);
            setStatus('ended');
        });

        return () => {
            echo.leave(`quiz.${session.id}`);
        };
    }, [session.id, timeLimitType]);

    // Timer Countdown
    useEffect(() => {
        if (status !== 'active' || isTimeUp) return;
        if (timeLimitType === 'question' && !currentQuestion) return; // Don't count down if waiting for question

        const timer = setInterval(() => {
            setTimeLeft(prev => {
                if (prev <= 1) {
                    clearInterval(timer);
                    setIsTimeUp(true);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [status, isTimeUp, currentQuestion, timeLimitType]);

    const submitAnswer = async (answer) => {
        if (selectedAnswer !== null || isSubmitting || !currentQuestion || isTimeUp) return;

        setSelectedAnswer(answer);
        setIsSubmitting(true);

        const timeTaken = Math.max(1, Math.round((Date.now() - questionStartTime) / 1000));

        try {
            const response = await axios.post(`/sessions/${session.id}/respond`, {
                question_id: currentQuestion.id,
                answer: answer,
                time_taken: timeTaken,
            });
            // ...

            setResult(response.data);
            setTotalAnswered(prev => prev + 1);

            if (response.data.correct) {
                setScore(prev => prev + response.data.points);
                setCorrectCount(prev => prev + 1);
            }
        } catch (error) {
            console.error('Failed to submit answer:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const getButtonStyle = (option) => {
        const baseStyle = "w-full p-4 text-left rounded-lg border-2 transition-all duration-300 ";

        if (selectedAnswer === null) {
            return baseStyle + (isTimeUp
                ? "border-gray-200 opacity-50 cursor-not-allowed"
                : "border-gray-200 hover:border-purple-500 hover:bg-purple-50 cursor-pointer");
        }

        if (selectedAnswer === option) {
            if (result?.correct) {
                return baseStyle + "border-green-500 bg-green-50 text-green-800";
            } else {
                return baseStyle + "border-red-400 bg-red-50 text-red-800";
            }
        }

        // Show correct answer subtly
        if (result && result.correctAnswer?.includes(option)) {
            return baseStyle + "border-green-300 bg-green-50/50";
        }

        return baseStyle + "border-gray-200 opacity-50";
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
        return 'text-white';
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-indigo-800 text-white flex flex-col items-center justify-center p-4">
            <Head title="Live Quiz" />

            {/* Score Bar & Timer -- Fixed Top */}
            {status !== 'waiting' && status !== 'ended' && (
                <div className="fixed top-0 left-0 right-0 bg-black/40 backdrop-blur-md shadow-lg z-50">
                    <div className="max-w-4xl mx-auto px-6 py-3 flex justify-between items-center">
                        <div>
                            <span className="text-purple-200 font-bold block">{session.quiz.title}</span>
                            <div className="flex gap-4 text-sm mt-1">
                                <span>Score: <span className="font-bold text-yellow-400">{score}</span></span>
                                <span>Correct: <span className="font-bold text-green-400">{correctCount}/{totalAnswered}</span></span>
                            </div>
                        </div>

                        {/* Timer Display */}
                        <div className={`flex items-center gap-3 ${getTimerColor(timeLeft, totalTime)}`}>
                            <div className="text-right">
                                <span className="text-xs uppercase text-gray-400 block tracking-wider">
                                    {timeLimitType === 'quiz' ? 'Quiz Time' : 'Time Left'}
                                </span>
                                <span className="font-mono text-3xl font-bold leading-none">
                                    {formatTime(timeLeft)}
                                </span>
                            </div>
                        </div>
                    </div>
                    {/* Progress bar */}
                    <div className="h-1 bg-white/10 w-full">
                        <div
                            className={`h-full transition-all duration-1000 ease-linear ${timeLeft / totalTime <= 0.1 ? 'bg-red-500' :
                                timeLeft / totalTime <= 0.25 ? 'bg-orange-500' : 'bg-purple-500'
                                }`}
                            style={{ width: `${(timeLeft / totalTime) * 100}%` }}
                        />
                    </div>
                </div>
            )}

            {/* Status Messages */}
            {status === 'active' && !currentQuestion && !isTimeUp && (
                <div className="pt-20 text-center">
                    <h1 className="text-4xl font-bold mb-4">Get Ready!</h1>
                    <p className="text-xl text-purple-200 animate-pulse">Waiting for host to start next question...</p>
                </div>
            )}

            {/* Time Up Message */}
            {isTimeUp && status === 'active' && (
                <div className="flex flex-col items-center mb-6 animate-bounce">
                    <span className="text-4xl">⏰</span>
                    <span className="text-xl font-bold text-red-300">Time's Up!</span>
                    {!result && <span className="text-sm text-gray-400">Answer submission closed for this question.</span>}
                </div>
            )}

            {/* Waiting State */}
            {status === 'waiting' && (
                <div className="text-center">
                    <h1 className="text-4xl font-bold mb-4">You're In!</h1>
                    <p className="text-xl text-purple-200 mb-2">{session.quiz.title}</p>
                    <p className="text-purple-300">Waiting for host to start...</p>
                    <div className="mt-8 animate-pulse text-6xl">⏳</div>
                </div>
            )}

            {/* Active Question Card */}
            {status === 'active' && currentQuestion && (
                <div className="w-full max-w-2xl mt-8"> {/* Adjusted margin for top bar */}
                    <div className={`bg-white text-gray-900 rounded-2xl p-8 shadow-2xl transition-opacity duration-500 ${isTimeUp && !result ? 'opacity-75 grayscale' : ''}`}>
                        <div className="flex justify-between items-start mb-6">
                            <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-medium">Question</span>
                            <span className="text-sm text-gray-500">{currentQuestion.points} points</span>
                        </div>

                        <div className="text-2xl font-bold mb-8">
                            {currentQuestion.content}
                        </div>
                        <div className="grid gap-3">
                            {currentQuestion.options?.map((opt, i) => (
                                <button
                                    key={i}
                                    onClick={() => submitAnswer(opt)}
                                    disabled={selectedAnswer !== null || isSubmitting || isTimeUp}
                                    className={getButtonStyle(opt)}
                                >
                                    <div className="flex items-center gap-3">
                                        <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${selectedAnswer === opt ? 'bg-white/20' : 'bg-gray-100'
                                            }`}>
                                            {String.fromCharCode(65 + i)}
                                        </span>
                                        <span>{opt}</span>
                                    </div>
                                </button>
                            ))}
                        </div>

                        {/* Feedback message */}
                        {result && (
                            <div className={`mt-6 text-center font-semibold ${result.correct ? 'text-green-600' : 'text-red-500'}`}>
                                {result.correct ? `Correct! +${result.points} points` : 'Incorrect'}
                                <div className="text-sm text-gray-400 font-normal mt-1">Waiting for next question...</div>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Ended: Scorecard */}
            {status === 'ended' && (
                <div className="w-full max-w-md pt-20">
                    <div className="bg-white text-gray-900 rounded-2xl p-8 shadow-2xl text-center">
                        <div className="text-5xl mb-4">🏆</div>
                        <h1 className="text-3xl font-bold mb-2">Quiz Complete!</h1>
                        <p className="text-gray-500 mb-6">{session.quiz.title}</p>

                        <div className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-xl p-6 mb-6">
                            <div className="text-5xl font-bold mb-2">{score}</div>
                            <div className="text-purple-200">Your Score</div>
                            <div className="text-sm mt-2 opacity-75">
                                {correctCount} correct out of {totalAnswered} answered
                            </div>
                        </div>

                        {leaderboard.length > 0 && (
                            <div className="mb-6">
                                <h3 className="font-bold text-gray-700 mb-3">Leaderboard</h3>
                                <div className="space-y-2 text-left">
                                    {leaderboard.slice(0, 5).map((entry, i) => (
                                        <div key={i} className={`flex items-center justify-between p-2 rounded ${i === 0 ? 'bg-yellow-50 border border-yellow-200' : 'bg-gray-50'
                                            }`}>
                                            <div className="flex items-center gap-2">
                                                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${i === 0 ? 'bg-yellow-400 text-yellow-900' :
                                                    i === 1 ? 'bg-gray-300 text-gray-700' :
                                                        i === 2 ? 'bg-orange-300 text-orange-800' :
                                                            'bg-gray-200 text-gray-600'
                                                    }`}>
                                                    {i + 1}
                                                </span>
                                                <span className="text-sm font-medium">{entry.user?.name || 'Unknown'}</span>
                                            </div>
                                            <span className="font-bold">{entry.score || 0}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div className="flex gap-3">
                            <Link
                                href={`/performance/${session.id}`}
                                className="flex-1 bg-white text-purple-600 border-2 border-purple-100 hover:bg-purple-50 px-6 py-3 rounded-lg font-bold"
                            >
                                View Report
                            </Link>
                            <Link
                                href="/dashboard"
                                className="flex-1 bg-purple-600 hover:bg-purple-500 text-white px-6 py-3 rounded-lg font-bold"
                            >
                                Dashboard
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
