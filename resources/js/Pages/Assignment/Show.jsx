import { Head, Link, router } from '@inertiajs/react';

export default function Show({ assignment, quiz, canAttempt, existingAttempts, maxAttempts, isAuthenticated }) {
    const startAttempt = () => {
        router.post(`/assignments/${assignment.id}/start`);
    };

    const attemptsUsed = existingAttempts?.length || 0;
    const attemptsRemaining = maxAttempts - attemptsUsed;

    return (
        <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100">
            <Head title={assignment.title} />

            <div className="max-w-2xl mx-auto px-4 py-12">
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                    {/* Header */}
                    <div className="bg-gradient-to-r from-amber-500 to-orange-600 p-8 text-white">
                        <h1 className="text-3xl font-bold mb-2">{assignment.title}</h1>
                        <p className="text-amber-100">by {quiz.creator?.name || 'Unknown'}</p>
                    </div>

                    {/* Content */}
                    <div className="p-8">
                        {/* Quiz Info */}
                        <div className="grid grid-cols-2 gap-4 mb-8">
                            <div className="bg-gray-50 rounded-lg p-4 text-center">
                                <p className="text-3xl font-bold text-amber-600">{quiz.questions?.length || 0}</p>
                                <p className="text-gray-600 text-sm">Questions</p>
                            </div>
                            <div className="bg-gray-50 rounded-lg p-4 text-center">
                                <p className="text-3xl font-bold text-amber-600">
                                    {quiz.time_limit_type === 'quiz' ? quiz.time_limit : '—'}
                                </p>
                                <p className="text-gray-600 text-sm">
                                    {quiz.time_limit_type === 'quiz' ? 'Minutes' : 'Per Question'}
                                </p>
                            </div>
                        </div>

                        {/* Deadline Warning */}
                        {assignment.deadline && (
                            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
                                <div className="flex items-center gap-2 text-amber-700">
                                    <span>⏰</span>
                                    <span className="font-medium">Deadline: {new Date(assignment.deadline).toLocaleString()}</span>
                                </div>
                            </div>
                        )}

                        {/* Attempts Info */}
                        {isAuthenticated && (
                            <div className="mb-6">
                                <div className="flex justify-between items-center text-sm text-gray-600 mb-2">
                                    <span>Attempts</span>
                                    <span>{attemptsUsed} / {maxAttempts}</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                    <div 
                                        className="bg-amber-500 h-2 rounded-full transition-all"
                                        style={{ width: `${(attemptsUsed / maxAttempts) * 100}%` }}
                                    ></div>
                                </div>
                            </div>
                        )}

                        {/* Previous Attempts */}
                        {existingAttempts?.length > 0 && (
                            <div className="mb-6">
                                <h3 className="font-medium text-gray-700 mb-3">Your Previous Attempts</h3>
                                <div className="space-y-2">
                                    {existingAttempts.map((attempt, index) => (
                                        <div key={attempt.id} className="flex justify-between items-center bg-gray-50 rounded-lg p-3">
                                            <span className="text-gray-600">Attempt {index + 1}</span>
                                            {attempt.completed_at ? (
                                                <div className="flex items-center gap-3">
                                                    <span className="font-bold">{attempt.score}/{attempt.total_points}</span>
                                                    <Link
                                                        href={`/assignments/${assignment.id}/result/${attempt.id}`}
                                                        className="text-amber-600 hover:underline text-sm"
                                                    >
                                                        View Results
                                                    </Link>
                                                </div>
                                            ) : (
                                                <Link
                                                    href={`/assignments/${assignment.id}/take/${attempt.id}`}
                                                    className="text-amber-600 hover:underline text-sm"
                                                >
                                                    Continue →
                                                </Link>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Action Button */}
                        {!isAuthenticated ? (
                            <div className="text-center">
                                <p className="text-gray-600 mb-4">Please log in to take this assignment</p>
                                <Link
                                    href={`/login?redirect=/a/${assignment.code}`}
                                    className="inline-block bg-amber-500 hover:bg-amber-600 text-white px-8 py-3 rounded-lg font-bold"
                                >
                                    Log In to Start
                                </Link>
                            </div>
                        ) : canAttempt ? (
                            <button
                                onClick={startAttempt}
                                className="w-full bg-amber-500 hover:bg-amber-600 text-white py-4 rounded-lg font-bold text-lg transition-colors"
                            >
                                {attemptsUsed > 0 ? 'Start New Attempt' : 'Start Assignment'}
                            </button>
                        ) : (
                            <div className="text-center py-4">
                                <p className="text-gray-600">
                                    {attemptsRemaining <= 0 
                                        ? "You've used all your attempts for this assignment."
                                        : "This assignment is no longer available."
                                    }
                                </p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center mt-6">
                    <Link href="/" className="text-gray-500 hover:text-gray-700 text-sm">
                        Powered by Quiz Platform
                    </Link>
                </div>
            </div>
        </div>
    );
}
