import { Head, Link } from '@inertiajs/react';

export default function Unavailable({ reason, message, deadline }) {
    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
            <Head title="Assignment Unavailable" />

            <div className="max-w-md mx-auto px-4">
                <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
                    <div className="text-6xl mb-4">
                        {reason === 'expired' ? '⏰' : '🚫'}
                    </div>
                    <h1 className="text-2xl font-bold text-gray-800 mb-2">
                        Assignment Unavailable
                    </h1>
                    <p className="text-gray-600 mb-6">{message}</p>

                    {reason === 'expired' && deadline && (
                        <div className="bg-gray-50 rounded-lg p-4 mb-6">
                            <p className="text-sm text-gray-500">Deadline was</p>
                            <p className="font-medium text-gray-700">
                                {new Date(deadline).toLocaleString()}
                            </p>
                        </div>
                    )}

                    <Link
                        href="/"
                        className="inline-block bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-medium"
                    >
                        Go to Homepage
                    </Link>
                </div>
            </div>
        </div>
    );
}
