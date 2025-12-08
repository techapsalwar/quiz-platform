import React, { useState, useEffect } from 'react';
import { Head, usePage, Link } from '@inertiajs/react';
import axios from 'axios';

export default function Host({ session }) {
    const { auth } = usePage().props;
    const [users, setUsers] = useState([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(-1);
    const [quizEnded, setQuizEnded] = useState(false);
    const [leaderboard, setLeaderboard] = useState([]);
    const questions = session.quiz.questions;

    useEffect(() => {
        const echo = window.getEcho?.();
        if (!echo) return;

        echo.join(`quiz.${session.id}`)
            .here((users) => setUsers(users))
            .joining((user) => setUsers((prev) => [...prev, user]))
            .leaving((user) => setUsers((prev) => prev.filter((u) => u.id !== user.id)));

        return () => {
            echo.leave(`quiz.${session.id}`);
        };
    }, [session.id]);

    const startQuiz = async () => {
        await axios.post(`/sessions/${session.id}/start`);
        setCurrentQuestionIndex(0);
        await nextQuestion(0);
    };

    const nextQuestion = async (index) => {
        const nextIndex = index ?? currentQuestionIndex + 1;
        if (nextIndex < questions.length) {
            await axios.post(`/sessions/${session.id}/next`, { index: nextIndex });
            setCurrentQuestionIndex(nextIndex);
        }
    };

    const endQuiz = async () => {
        const response = await axios.post(`/sessions/${session.id}/end`);
        setLeaderboard(response.data.leaderboard || []);
        setQuizEnded(true);
    };

    const isLastQuestion = currentQuestionIndex === questions.length - 1;
    const allQuestionsShown = currentQuestionIndex >= questions.length - 1 && currentQuestionIndex !== -1;

    return (
        <div className="min-h-screen bg-gray-900 text-white p-8">
            <Head title={`Host: ${session.quiz.title}`} />

            <div className="max-w-6xl mx-auto flex gap-8">
                {/* Main Control Area */}
                <div className="w-3/4">
                    <h1 className="text-3xl font-bold mb-4">{session.quiz.title}</h1>
                    <div className="text-xl text-gray-400 mb-8">Access Code: <span className="text-purple-400 font-mono font-bold text-4xl ml-2">{session.access_code}</span></div>

                    {/* Waiting State */}
                    {currentQuestionIndex === -1 && !quizEnded && (
                        <div className="bg-gray-800 p-8 rounded-xl text-center">
                            <h2 className="text-2xl mb-4">Waiting for students...</h2>
                            <p className="text-gray-400 mb-6">{users.length} participant(s) joined</p>
                            <button
                                onClick={startQuiz}
                                className="bg-green-600 hover:bg-green-500 text-white px-8 py-4 rounded-xl text-xl font-bold"
                            >
                                Start Quiz
                            </button>
                        </div>
                    )}

                    {/* Active Question State */}
                    {currentQuestionIndex >= 0 && !quizEnded && (
                        <div className="bg-gray-800 p-8 rounded-xl">
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-xl text-gray-400">Question {currentQuestionIndex + 1} / {questions.length}</h2>
                                {isLastQuestion ? (
                                    <button
                                        onClick={endQuiz}
                                        className="bg-red-600 hover:bg-red-500 text-white px-6 py-2 rounded-lg font-bold"
                                    >
                                        End Quiz
                                    </button>
                                ) : (
                                    <button
                                        onClick={() => nextQuestion()}
                                        className="bg-purple-600 hover:bg-purple-500 text-white px-6 py-2 rounded-lg"
                                    >
                                        Next Question
                                    </button>
                                )}
                            </div>
                            <div className="text-3xl font-bold mb-8">
                                {questions[currentQuestionIndex].content}
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                {questions[currentQuestionIndex].options.map((opt, i) => (
                                    <div key={i} className={`p-4 rounded-lg border-2 ${questions[currentQuestionIndex].correct_answer.includes(opt)
                                            ? 'border-green-500 bg-green-500/10'
                                            : 'border-gray-600'
                                        }`}>
                                        {opt}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Quiz Ended State */}
                    {quizEnded && (
                        <div className="bg-gray-800 p-8 rounded-xl text-center">
                            <div className="text-6xl mb-4">🎉</div>
                            <h2 className="text-3xl font-bold mb-4">Quiz Complete!</h2>
                            <p className="text-gray-400 mb-8">{questions.length} questions • {users.length} participants</p>

                            {leaderboard.length > 0 && (
                                <div className="mb-8">
                                    <h3 className="text-xl font-bold mb-4">Leaderboard</h3>
                                    <div className="space-y-2 max-w-md mx-auto">
                                        {leaderboard.slice(0, 5).map((entry, i) => (
                                            <div key={i} className={`flex items-center justify-between p-3 rounded-lg ${i === 0 ? 'bg-yellow-500/20 border border-yellow-500' : 'bg-gray-700'
                                                }`}>
                                                <div className="flex items-center gap-3">
                                                    <span className="font-bold text-lg">{i + 1}</span>
                                                    <span>{entry.user?.name || 'Unknown'}</span>
                                                </div>
                                                <div className="text-right">
                                                    <span className="font-bold text-lg">{entry.score || 0}</span>
                                                    <span className="text-gray-400 text-sm ml-1">pts</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            <Link
                                href="/dashboard"
                                className="inline-block bg-purple-600 hover:bg-purple-500 text-white px-8 py-3 rounded-xl font-bold"
                            >
                                Back to Dashboard
                            </Link>
                        </div>
                    )}
                </div>

                {/* Sidebar: Participants */}
                <div className="w-1/4 bg-gray-800 p-4 rounded-xl h-fit">
                    <h3 className="text-xl font-bold mb-4 flex justify-between">
                        Participants <span className="text-purple-400">{users.length}</span>
                    </h3>
                    <div className="space-y-2 max-h-96 overflow-y-auto">
                        {users.map(user => (
                            <div key={user.id} className="flex items-center gap-2 p-2 bg-gray-700 rounded-lg">
                                <div className="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center text-sm font-bold">
                                    {user.name?.[0] || '?'}
                                </div>
                                <span className="truncate">{user.name}</span>
                            </div>
                        ))}
                        {users.length === 0 && (
                            <p className="text-gray-500 text-sm text-center py-4">No participants yet</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
