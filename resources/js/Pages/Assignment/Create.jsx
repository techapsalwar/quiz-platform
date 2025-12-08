import { Head, useForm, Link } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';

export default function Create({ quiz }) {
    const { data, setData, post, processing, errors } = useForm({
        title: quiz.title,
        deadline: '',
        max_attempts: 1,
        show_answers_after: true,
    });

    const submit = (e) => {
        e.preventDefault();
        post(`/quizzes/${quiz.id}/assignments`);
    };

    // Get minimum datetime (now + 1 hour)
    const getMinDateTime = () => {
        const now = new Date();
        now.setHours(now.getHours() + 1);
        return now.toISOString().slice(0, 16);
    };

    return (
        <AppLayout>
            <Head title="Create Assignment" />

            <div className="max-w-2xl mx-auto px-4 py-8">
                <div className="mb-6">
                    <Link href="/dashboard" className="text-purple-600 hover:underline text-sm">
                        ← Back to Dashboard
                    </Link>
                </div>

                <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                    <div className="bg-gradient-to-r from-amber-500 to-orange-600 p-6 text-white">
                        <h1 className="text-2xl font-bold">📋 Create Assignment</h1>
                        <p className="text-amber-100 mt-1">
                            Generate a shareable link for "{quiz.title}"
                        </p>
                    </div>

                    <form onSubmit={submit} className="p-6 space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Assignment Title
                            </label>
                            <input
                                type="text"
                                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                value={data.title}
                                onChange={e => setData('title', e.target.value)}
                                placeholder="e.g., Week 5 Quiz"
                            />
                            {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Deadline (Optional)
                            </label>
                            <input
                                type="datetime-local"
                                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                value={data.deadline}
                                onChange={e => setData('deadline', e.target.value)}
                                min={getMinDateTime()}
                            />
                            <p className="text-gray-500 text-sm mt-1">
                                Leave empty for no deadline. After this time, the link will expire.
                            </p>
                            {errors.deadline && <p className="text-red-500 text-sm mt-1">{errors.deadline}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Maximum Attempts per Participant
                            </label>
                            <select
                                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                value={data.max_attempts}
                                onChange={e => setData('max_attempts', parseInt(e.target.value))}
                            >
                                <option value={1}>1 attempt</option>
                                <option value={2}>2 attempts</option>
                                <option value={3}>3 attempts</option>
                                <option value={5}>5 attempts</option>
                                <option value={10}>Unlimited (10)</option>
                            </select>
                            {errors.max_attempts && <p className="text-red-500 text-sm mt-1">{errors.max_attempts}</p>}
                        </div>

                        <div>
                            <label className="flex items-center gap-3 cursor-pointer">
                                <input
                                    type="checkbox"
                                    className="w-5 h-5 rounded border-gray-300 text-amber-600 focus:ring-amber-500"
                                    checked={data.show_answers_after}
                                    onChange={e => setData('show_answers_after', e.target.checked)}
                                />
                                <div>
                                    <span className="font-medium text-gray-700">Show correct answers after submission</span>
                                    <p className="text-gray-500 text-sm">Participants will see which answers were correct</p>
                                </div>
                            </label>
                        </div>

                        <div className="bg-gray-50 rounded-lg p-4">
                            <h3 className="font-medium text-gray-700 mb-2">📝 Quiz Details</h3>
                            <div className="text-sm text-gray-600 space-y-1">
                                <p><span className="font-medium">Questions:</span> {quiz.questions?.length || 0}</p>
                                <p><span className="font-medium">Type:</span> {quiz.type === 'exam' ? 'Exam' : 'Practice'}</p>
                                <p><span className="font-medium">Time Limit:</span> {quiz.time_limit_type === 'quiz' ? `${quiz.time_limit} minutes` : 'Per question'}</p>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <Link
                                href="/dashboard"
                                className="flex-1 py-3 border border-gray-300 rounded-lg text-center text-gray-700 hover:bg-gray-50 font-medium"
                            >
                                Cancel
                            </Link>
                            <button
                                type="submit"
                                disabled={processing}
                                className="flex-1 bg-amber-500 hover:bg-amber-600 text-white py-3 rounded-lg font-bold disabled:opacity-50"
                            >
                                {processing ? 'Creating...' : '🔗 Create Assignment Link'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}
