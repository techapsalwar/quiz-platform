import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { CheckCircle2, XCircle, Clock, Trophy, Target, ArrowLeft, Activity } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import AppLayout from '@/Layouts/AppLayout';

export default function Report({ session, stats, questions, comparison }) {
    const chartData = [
        { name: 'Your Score', score: comparison.user_score, color: '#8b5cf6' },
        { name: 'Average', score: comparison.avg_score, color: '#9ca3af' },
        { name: 'Top Score', score: comparison.top_score, color: '#fbbf24' },
    ];

    return (
        <AppLayout>
            <Head title={`Report: ${session.quiz_title}`} />
            <div className="py-8 px-4 sm:px-6 lg:px-8">

            <div className="max-w-6xl mx-auto">
                <div className="mb-8 flex items-center justify-between">
                    <div>
                        <Link href="/performance" className="text-purple-600 hover:text-purple-700 font-medium flex items-center gap-1 mb-2">
                            <ArrowLeft size={16} /> Back to Performance
                        </Link>
                        <h1 className="text-3xl font-bold text-gray-900">{session.quiz_title}</h1>
                        <p className="text-gray-500">Taken on {session.date}</p>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                    {/* Score Card */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 relative overflow-hidden">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-sm font-medium text-gray-500">Score</p>
                                <h3 className="text-3xl font-bold text-gray-900">{stats.score}</h3>
                                <p className="text-xs text-green-600 mt-1">
                                    {stats.correct} / {stats.total} Correct
                                </p>
                            </div>
                            <div className="p-2 bg-purple-50 rounded-lg text-purple-600">
                                <Target size={24} />
                            </div>
                        </div>
                        <div className="absolute inset-x-0 bottom-0 h-1 bg-purple-500" style={{ width: `${stats.accuracy}%` }}></div>
                    </div>

                    {/* Rank Card */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-sm font-medium text-gray-500">Rank</p>
                                <h3 className="text-3xl font-bold text-gray-900">#{stats.rank}</h3>
                                <p className="text-xs text-gray-500 mt-1">
                                    Top {100 - stats.percentile}% ({stats.total_participants} participants)
                                </p>
                            </div>
                            <div className="p-2 bg-yellow-50 rounded-lg text-yellow-600">
                                <Trophy size={24} />
                            </div>
                        </div>
                    </div>

                    {/* Accuracy Card */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-sm font-medium text-gray-500">Accuracy</p>
                                <h3 className="text-3xl font-bold text-gray-900">{stats.accuracy}%</h3>
                            </div>
                            <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                                <Activity size={24} />
                            </div>
                        </div>
                    </div>

                    {/* Time Card */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-sm font-medium text-gray-500">Avg Speed</p>
                                <h3 className="text-3xl font-bold text-gray-900">{stats.avg_time}s</h3>
                                <p className="text-xs text-gray-500 mt-1">per question</p>
                            </div>
                            <div className="p-2 bg-green-50 rounded-lg text-green-600">
                                <Clock size={24} />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Performance Chart */}
                    <div className="lg:col-span-1">
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-full">
                            <h3 className="font-bold text-gray-800 mb-6">Performance Comparison</h3>
                            <div className="h-64">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={chartData}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                        <XAxis dataKey="name" axisLine={false} tickLine={false} fontSize={12} />
                                        <YAxis hide />
                                        <Tooltip
                                            cursor={{ fill: 'transparent' }}
                                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                        />
                                        <Bar dataKey="score" radius={[4, 4, 0, 0]}>
                                            {chartData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.color} />
                                            ))}
                                        </Bar>
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>

                    {/* Question Analysis */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                            <div className="p-6 border-b border-gray-100">
                                <h3 className="font-bold text-gray-800">Question Breakdown</h3>
                            </div>
                            <div className="divide-y divide-gray-100">
                                {questions.map((q, index) => (
                                    <div key={q.id} className="p-6 hover:bg-gray-50 transition-colors">
                                        <div className="flex items-start gap-4">
                                            <div className="flex-shrink-0 mt-1">
                                                {q.is_correct ? (
                                                    <CheckCircle2 className="text-green-500" size={24} />
                                                ) : (
                                                    <XCircle className="text-red-500" size={24} />
                                                )}
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex justify-between items-start mb-2">
                                                    <h4 className="text-gray-900 font-medium text-lg leading-snug">
                                                        <span className="text-gray-400 font-normal text-sm mr-2">{index + 1}.</span>
                                                        {q.content}
                                                    </h4>
                                                    <span className="flex items-center text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded ml-2 whitespace-nowrap">
                                                        <Clock size={12} className="mr-1" />
                                                        {q.time_taken}s
                                                    </span>
                                                </div>

                                                <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                    <div className={`p-3 rounded-lg border text-sm ${q.is_correct
                                                            ? 'bg-green-50 border-green-200 text-green-900'
                                                            : 'bg-red-50 border-red-200 text-red-900'
                                                        }`}>
                                                        <span className="block text-xs uppercase tracking-wide opacity-70 mb-1">Your Answer</span>
                                                        <span className="font-semibold">
                                                            {Array.isArray(q.user_answer) ? q.user_answer.join(', ') : (q.user_answer || 'No Answer')}
                                                        </span>
                                                    </div>

                                                    {!q.is_correct && (
                                                        <div className="p-3 rounded-lg border border-green-200 bg-green-50 text-green-900 text-sm">
                                                            <span className="block text-xs uppercase tracking-wide opacity-70 mb-1">Correct Answer</span>
                                                            <span className="font-semibold">
                                                                {Array.isArray(q.correct_answer) ? q.correct_answer.join(', ') : q.correct_answer}
                                                            </span>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="flex-shrink-0 text-right">
                                                <span className={`font-bold ${q.is_correct ? 'text-green-600' : 'text-gray-400'}`}>
                                                    +{q.score}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            </div>
        </AppLayout>
    );
}
