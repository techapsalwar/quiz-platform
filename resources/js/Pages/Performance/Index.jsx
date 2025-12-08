import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, Award, Calendar, ChevronRight, Activity } from 'lucide-react';
import AppLayout from '@/Layouts/AppLayout';

export default function Index({ sessions, chartData }) {
    // Calculate aggregate stats
    const totalQuizzes = sessions.length;
    const avgScore = sessions.length > 0 ? Math.round(sessions.reduce((acc, s) => acc + s.score, 0) / sessions.length) : 0;
    const avgAccuracy = sessions.length > 0 ? Math.round(sessions.reduce((acc, s) => acc + s.accuracy, 0) / sessions.length) : 0;

    return (
        <AppLayout>
            <Head title="Performance Analysis" />

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <Link href="/dashboard" className="text-gray-500 hover:text-gray-900 text-sm font-medium mb-1 inline-block">← Back to Dashboard</Link>
                        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
                            <TrendingUp className="text-purple-600" /> Performance Analysis
                        </h1>
                        <p className="text-gray-500 mt-1 pl-9">Overview of your quiz history and progress</p>
                    </div>
                </div>

                {/* Aggregate Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
                        <div className="p-3 bg-indigo-50 text-indigo-600 rounded-lg">
                            <Award size={32} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500 font-medium">Total Quizzes</p>
                            <h3 className="text-2xl font-bold text-gray-900">{totalQuizzes}</h3>
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
                        <div className="p-3 bg-green-50 text-green-600 rounded-lg">
                            <Activity size={32} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500 font-medium">Avg Accuracy</p>
                            <h3 className="text-2xl font-bold text-gray-900">{avgAccuracy}%</h3>
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
                        <div className="p-3 bg-purple-50 text-purple-600 rounded-lg">
                            <Calendar size={32} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500 font-medium">Last Activity</p>
                            <h3 className="text-lg font-bold text-gray-900 truncate max-w-[150px]">
                                {sessions[0]?.date || 'None'}
                            </h3>
                        </div>
                    </div>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Progress Chart */}
                    <div className="lg:col-span-2">
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-[400px]">
                            <h3 className="font-bold text-gray-800 mb-6">Accuracy Trend</h3>
                            {chartData.length > 1 ? (
                                <ResponsiveContainer width="100%" height="100%">
                                    <LineChart data={chartData} margin={{ top: 5, right: 30, left: 0, bottom: 50 }}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                        <XAxis dataKey="date" tick={{ fill: '#9ca3af', fontSize: 12 }} axisLine={false} tickLine={false} />
                                        <YAxis tick={{ fill: '#9ca3af', fontSize: 12 }} axisLine={false} tickLine={false} domain={[0, 100]} />
                                        <Tooltip
                                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                            labelStyle={{ color: '#6b7280' }}
                                        />
                                        <Line
                                            type="monotone"
                                            dataKey="accuracy"
                                            stroke="#8b5cf6"
                                            strokeWidth={3}
                                            dot={{ r: 4, fill: '#8b5cf6', strokeWidth: 2, stroke: '#fff' }}
                                            activeDot={{ r: 8 }}
                                        />
                                    </LineChart>
                                </ResponsiveContainer>
                            ) : (
                                <div className="h-full flex items-center justify-center text-gray-400">
                                    Not enough data to display trend graph
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Recent History */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden h-[400px] flex flex-col">
                            <div className="p-6 border-b border-gray-100 flex-shrink-0">
                                <h3 className="font-bold text-gray-800">Recent Quizzes</h3>
                            </div>
                            <div className="overflow-y-auto flex-grow p-2">
                                {sessions.length === 0 ? (
                                    <div className="text-center py-10 text-gray-400 text-sm">No quizzes taken yet</div>
                                ) : (
                                    <div className="space-y-2">
                                        {sessions.map(session => (
                                            <Link
                                                key={session.id}
                                                href={`/performance/${session.id}`}
                                                className="block p-4 rounded-lg hover:bg-gray-50 border border-transparent hover:border-gray-200 transition-colors group"
                                            >
                                                <div className="flex justify-between items-center mb-1">
                                                    <h4 className="font-semibold text-gray-900 group-hover:text-purple-600 transition-colors line-clamp-1">
                                                        {session.quiz_title}
                                                    </h4>
                                                    <ChevronRight size={16} className="text-gray-300 group-hover:text-purple-400" />
                                                </div>
                                                <div className="flex justify-between items-end">
                                                    <span className="text-xs text-gray-500">{session.date}</span>
                                                    <div className="flex flex-col items-end">
                                                        <span className={`text-sm font-bold ${session.accuracy >= 80 ? 'text-green-600' :
                                                                session.accuracy >= 50 ? 'text-yellow-600' : 'text-red-600'
                                                            }`}>
                                                            {session.accuracy}%
                                                        </span>
                                                        <span className="text-xs text-gray-400">{session.score} pts</span>
                                                    </div>
                                                </div>
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
