import { Head, useForm, Link, router } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import { useState } from 'react';

export default function Manage({ assignment, shareableUrl, attempts }) {
    const [copied, setCopied] = useState(false);
    const { data, setData, put, processing, delete: destroy } = useForm({
        title: assignment.title || '',
        deadline: assignment.deadline ? new Date(assignment.deadline).toISOString().slice(0, 16) : '',
        max_attempts: assignment.max_attempts,
        show_answers_after: assignment.show_answers_after,
        is_active: assignment.is_active,
    });

    const copyLink = () => {
        navigator.clipboard.writeText(shareableUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleUpdate = (e) => {
        e.preventDefault();
        put(`/assignments/${assignment.id}`);
    };

    const handleDelete = () => {
        if (confirm('Are you sure you want to delete this assignment? All attempt data will be lost.')) {
            destroy(`/assignments/${assignment.id}`);
        }
    };

    const isExpired = assignment.deadline && new Date(assignment.deadline) < new Date();

    return (
        <AppLayout>
            <Head title="Manage Assignment" />

            <div className="max-w-4xl mx-auto px-4 py-8">
                <div className="mb-6">
                    <Link href="/dashboard" className="text-purple-600 hover:underline text-sm">
                        ← Back to Dashboard
                    </Link>
                </div>

                {/* Share Link Card */}
                <div className="bg-gradient-to-r from-amber-500 to-orange-600 rounded-xl p-6 text-white mb-6 shadow-lg">
                    <h1 className="text-2xl font-bold mb-2">📋 {assignment.title}</h1>
                    <p className="text-amber-100 mb-4">Share this link with your participants</p>
                    
                    <div className="bg-white/20 backdrop-blur rounded-lg p-4 flex items-center gap-3">
                        <input
                            type="text"
                            readOnly
                            value={shareableUrl}
                            className="flex-grow bg-transparent border-none text-white font-mono text-lg focus:outline-none"
                        />
                        <button
                            onClick={copyLink}
                            className="bg-white text-amber-600 px-6 py-2 rounded-lg font-bold hover:bg-amber-50 transition-colors"
                        >
                            {copied ? '✓ Copied!' : '📋 Copy'}
                        </button>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-4 text-sm">
                        <div className="flex items-center gap-2">
                            <span className={`w-2 h-2 rounded-full ${assignment.is_active && !isExpired ? 'bg-green-400' : 'bg-red-400'}`}></span>
                            <span>{assignment.is_active && !isExpired ? 'Active' : isExpired ? 'Expired' : 'Inactive'}</span>
                        </div>
                        {assignment.deadline && (
                            <div className="flex items-center gap-2">
                                <span>⏰</span>
                                <span>Deadline: {new Date(assignment.deadline).toLocaleString()}</span>
                            </div>
                        )}
                        <div className="flex items-center gap-2">
                            <span>🔄</span>
                            <span>Max {assignment.max_attempts} attempt(s)</span>
                        </div>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    {/* Settings */}
                    <div className="bg-white rounded-xl shadow-lg p-6">
                        <h2 className="text-lg font-bold mb-4">⚙️ Settings</h2>
                        <form onSubmit={handleUpdate} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                                <input
                                    type="text"
                                    className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-amber-500"
                                    value={data.title}
                                    onChange={e => setData('title', e.target.value)}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Deadline</label>
                                <input
                                    type="datetime-local"
                                    className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-amber-500"
                                    value={data.deadline}
                                    onChange={e => setData('deadline', e.target.value)}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Max Attempts</label>
                                <select
                                    className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-amber-500"
                                    value={data.max_attempts}
                                    onChange={e => setData('max_attempts', parseInt(e.target.value))}
                                >
                                    <option value={1}>1</option>
                                    <option value={2}>2</option>
                                    <option value={3}>3</option>
                                    <option value={5}>5</option>
                                    <option value={10}>10</option>
                                </select>
                            </div>

                            <div className="flex items-center gap-3">
                                <input
                                    type="checkbox"
                                    id="show_answers"
                                    className="w-4 h-4 rounded border-gray-300 text-amber-600"
                                    checked={data.show_answers_after}
                                    onChange={e => setData('show_answers_after', e.target.checked)}
                                />
                                <label htmlFor="show_answers" className="text-sm text-gray-700">Show answers after completion</label>
                            </div>

                            <div className="flex items-center gap-3">
                                <input
                                    type="checkbox"
                                    id="is_active"
                                    className="w-4 h-4 rounded border-gray-300 text-amber-600"
                                    checked={data.is_active}
                                    onChange={e => setData('is_active', e.target.checked)}
                                />
                                <label htmlFor="is_active" className="text-sm text-gray-700">Assignment is active</label>
                            </div>

                            <div className="flex gap-3 pt-4">
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="flex-1 bg-amber-500 hover:bg-amber-600 text-white py-2 rounded-lg font-semibold disabled:opacity-50"
                                >
                                    Save Changes
                                </button>
                                <button
                                    type="button"
                                    onClick={handleDelete}
                                    className="px-4 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200"
                                >
                                    Delete
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* Attempts */}
                    <div className="bg-white rounded-xl shadow-lg p-6">
                        <h2 className="text-lg font-bold mb-4">📊 Submissions ({attempts.length})</h2>
                        
                        {attempts.length === 0 ? (
                            <div className="text-center py-8 text-gray-400">
                                <p className="text-4xl mb-2">📭</p>
                                <p>No submissions yet</p>
                            </div>
                        ) : (
                            <div className="space-y-3 max-h-96 overflow-y-auto">
                                {attempts.map(attempt => (
                                    <div key={attempt.id} className="border border-gray-200 rounded-lg p-3 hover:border-amber-300 transition-colors">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <p className="font-medium">{attempt.user?.name || 'Unknown'}</p>
                                                <p className="text-sm text-gray-500">{attempt.user?.email}</p>
                                            </div>
                                            <div className="text-right">
                                                {attempt.completed_at ? (
                                                    <>
                                                        <p className="font-bold text-lg">
                                                            {attempt.score}/{attempt.total_points}
                                                        </p>
                                                        <p className="text-sm text-gray-500">
                                                            {Math.round((attempt.score / attempt.total_points) * 100)}%
                                                        </p>
                                                    </>
                                                ) : (
                                                    <span className="text-amber-500 text-sm">In progress</span>
                                                )}
                                            </div>
                                        </div>
                                        <p className="text-xs text-gray-400 mt-2">
                                            {attempt.completed_at 
                                                ? `Completed: ${new Date(attempt.completed_at).toLocaleString()}`
                                                : `Started: ${new Date(attempt.started_at).toLocaleString()}`
                                            }
                                        </p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
