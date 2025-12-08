import { Head, useForm, Link } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';

export default function Dashboard({ quizzes }) {
    const { data, setData, post, processing } = useForm({
        access_code: '',
    });

    const handleJoin = (e) => {
        e.preventDefault();
        post('/sessions/join');
    };

    const hostQuiz = (quizId) => {
        if (confirm('Start a new live session for this quiz?')) {
            // We can't use route() inside standard JS easily without the helper, 
            // but Inertia's Link with method='post' is better, or a manual form.
            // Actually router.post is better but useForm is fine for join.
            // For listing, we'll use a Link acting as a button.
        }
    }

    return (
        <AppLayout>
            <Head title="Dashboard" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

                {/* Join Section */}
                <div className="grid md:grid-cols-2 gap-8 mb-8">
                    <div className="bg-white p-6 rounded-xl shadow-lg border-2 border-purple-100">
                        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                            🚀 Join a Live Quiz
                        </h2>
                        <form onSubmit={handleJoin} className="flex gap-4">
                            <input
                                type="text"
                                className="flex-grow border-2 border-gray-200 p-3 rounded-lg text-lg focus:border-purple-500 focus:outline-none uppercase tracking-widest font-mono"
                                placeholder="ENTER ACCESS CODE"
                                value={data.access_code}
                                onChange={e => setData('access_code', e.target.value)}
                            />
                            <button
                                type="submit"
                                className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-lg font-bold text-lg disabled:opacity-50"
                                disabled={processing}
                            >
                                JOIN
                            </button>
                        </form>
                    </div>

                    {/* Performance Card */}
                    <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl p-6 text-white shadow-lg flex justify-between items-center transform transition hover:scale-[1.01]">
                        <div>
                            <h2 className="text-2xl font-bold mb-1">📈 Your Performance</h2>
                            <p className="text-indigo-100 mb-4">Track your progress and analyze results.</p>
                            <Link href="/performance" className="bg-white text-indigo-600 px-6 py-2 rounded-lg font-bold hover:bg-indigo-50 inline-block">
                                View Analytics
                            </Link>
                        </div>
                        <div className="text-6xl opacity-20">📊</div>
                    </div>
                </div>

                {/* My Quizzes Section */}
                <div>
                    <h2 className="text-2xl font-bold mb-6 text-gray-800">My Quizzes</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {quizzes.length === 0 ? (
                            <div className="col-span-3 text-center py-12 text-gray-400">
                                You haven't created any quizzes yet.
                                <Link href="/quizzes/create" className="text-purple-500 ml-1 hover:underline">Create one now!</Link>
                            </div>
                        ) : (
                            quizzes.map(quiz => (
                                <div key={quiz.id} className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow">
                                    <h3 className="text-xl font-bold mb-2 truncate">{quiz.title}</h3>
                                    <p className="text-gray-500 text-sm mb-4 line-clamp-2">{quiz.description || 'No description'}</p>

                                    <div className="flex gap-2 flex-wrap">
                                        <Link
                                            href={`/quizzes/${quiz.id}/take`}
                                            className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded font-semibold text-center text-sm"
                                        >
                                            Take Solo
                                        </Link>
                                        <Link
                                            href={`/quizzes/${quiz.id}/sessions`}
                                            method="post"
                                            as="button"
                                            className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded font-semibold text-center text-sm"
                                        >
                                            Host Live
                                        </Link>
                                        <Link
                                            href={`/quizzes/${quiz.id}/assignments/create`}
                                            className="flex-1 bg-amber-500 hover:bg-amber-600 text-white py-2 rounded font-semibold text-center text-sm"
                                        >
                                            Assign
                                        </Link>
                                    </div>
                                    <div className="mt-2">
                                        <Link
                                            href={`/quizzes/${quiz.id}/edit`}
                                            className="w-full block px-4 py-2 border border-gray-300 rounded text-gray-600 hover:bg-gray-50 text-sm text-center"
                                        >
                                            Edit
                                        </Link>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
