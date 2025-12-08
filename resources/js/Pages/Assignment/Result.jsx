import { Head, Link } from '@inertiajs/react';

export default function Result({ assignment, attempt, quiz, showAnswers }) {
    const percentage = attempt.total_points > 0 
        ? Math.round((attempt.score / attempt.total_points) * 100) 
        : 0;

    const getGrade = (pct) => {
        if (pct >= 90) return { grade: 'A', color: 'text-green-600', bg: 'bg-green-50' };
        if (pct >= 80) return { grade: 'B', color: 'text-blue-600', bg: 'bg-blue-50' };
        if (pct >= 70) return { grade: 'C', color: 'text-yellow-600', bg: 'bg-yellow-50' };
        if (pct >= 60) return { grade: 'D', color: 'text-orange-600', bg: 'bg-orange-50' };
        return { grade: 'F', color: 'text-red-600', bg: 'bg-red-50' };
    };

    const gradeInfo = getGrade(percentage);

    // Create a map of responses for easy lookup
    const responseMap = {};
    (attempt.responses || []).forEach(r => {
        responseMap[r.question_id] = r.answer;
    });

    const formatTime = (seconds) => {
        if (!seconds) return 'N/A';
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}m ${secs}s`;
    };

    return (
        <div className="min-h-screen bg-gray-100 py-8">
            <Head title="Assignment Results" />

            <div className="max-w-3xl mx-auto px-4">
                {/* Header Card */}
                <div className={`${gradeInfo.bg} rounded-2xl p-8 mb-6 text-center`}>
                    <h1 className="text-2xl font-bold text-gray-800 mb-2">{assignment.title}</h1>
                    <p className="text-gray-600 mb-6">Your Results</p>

                    <div className="flex justify-center items-center gap-8">
                        <div>
                            <div className={`text-6xl font-bold ${gradeInfo.color}`}>{percentage}%</div>
                            <p className="text-gray-500">Score</p>
                        </div>
                        <div className={`w-24 h-24 rounded-full ${gradeInfo.bg} border-4 border-current flex items-center justify-center ${gradeInfo.color}`}>
                            <span className="text-4xl font-bold">{gradeInfo.grade}</span>
                        </div>
                    </div>

                    <div className="mt-6 grid grid-cols-3 gap-4 max-w-sm mx-auto">
                        <div className="bg-white/50 rounded-lg p-3">
                            <p className="text-2xl font-bold text-gray-800">{attempt.score}</p>
                            <p className="text-xs text-gray-500">Points</p>
                        </div>
                        <div className="bg-white/50 rounded-lg p-3">
                            <p className="text-2xl font-bold text-gray-800">{attempt.total_points}</p>
                            <p className="text-xs text-gray-500">Total</p>
                        </div>
                        <div className="bg-white/50 rounded-lg p-3">
                            <p className="text-2xl font-bold text-gray-800">{formatTime(attempt.time_taken)}</p>
                            <p className="text-xs text-gray-500">Time</p>
                        </div>
                    </div>
                </div>

                {/* Questions Review */}
                {showAnswers && (
                    <div className="space-y-4">
                        <h2 className="text-xl font-bold text-gray-800 mb-4">Question Review</h2>
                        
                        {quiz.questions.map((question, index) => {
                            const userAnswer = responseMap[question.id];
                            const correctAnswer = question.correct_answer?.[0];
                            const isCorrect = userAnswer === correctAnswer;

                            return (
                                <div 
                                    key={question.id} 
                                    className={`bg-white rounded-xl p-6 border-l-4 ${
                                        isCorrect ? 'border-green-500' : 'border-red-500'
                                    }`}
                                >
                                    <div className="flex items-start justify-between mb-4">
                                        <div className="flex items-center gap-2">
                                            <span className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${
                                                isCorrect ? 'bg-green-500' : 'bg-red-500'
                                            }`}>
                                                {isCorrect ? '✓' : '✗'}
                                            </span>
                                            <span className="text-gray-500 text-sm">Question {index + 1}</span>
                                        </div>
                                        <span className="text-sm text-gray-400">{question.points} pt(s)</span>
                                    </div>

                                    <p className="font-medium mb-4">{question.content}</p>

                                    {question.type === 'mcq' && (
                                        <div className="space-y-2">
                                            {question.options?.map((option, idx) => {
                                                const isUserAnswer = option === userAnswer;
                                                const isCorrectOption = option === correctAnswer;

                                                return (
                                                    <div
                                                        key={idx}
                                                        className={`p-3 rounded-lg border ${
                                                            isCorrectOption
                                                                ? 'bg-green-50 border-green-300'
                                                                : isUserAnswer
                                                                    ? 'bg-red-50 border-red-300'
                                                                    : 'bg-gray-50 border-gray-200'
                                                        }`}
                                                    >
                                                        <div className="flex items-center gap-2">
                                                            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                                                                isCorrectOption
                                                                    ? 'bg-green-500 text-white'
                                                                    : isUserAnswer
                                                                        ? 'bg-red-500 text-white'
                                                                        : 'bg-gray-300 text-gray-600'
                                                            }`}>
                                                                {String.fromCharCode(65 + idx)}
                                                            </span>
                                                            <span className={isCorrectOption || isUserAnswer ? 'font-medium' : ''}>
                                                                {option}
                                                            </span>
                                                            {isCorrectOption && <span className="ml-auto text-green-600 text-sm">✓ Correct</span>}
                                                            {isUserAnswer && !isCorrectOption && <span className="ml-auto text-red-600 text-sm">Your answer</span>}
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    )}

                                    {(question.type === 'true_false' || question.type === 'fill_blank') && (
                                        <div className="space-y-2">
                                            <div className={`p-3 rounded-lg ${isCorrect ? 'bg-green-50' : 'bg-red-50'}`}>
                                                <span className="text-sm text-gray-500">Your answer: </span>
                                                <span className="font-medium">{userAnswer || 'Not answered'}</span>
                                            </div>
                                            {!isCorrect && (
                                                <div className="p-3 rounded-lg bg-green-50">
                                                    <span className="text-sm text-gray-500">Correct answer: </span>
                                                    <span className="font-medium text-green-700">{correctAnswer}</span>
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                )}

                {!showAnswers && (
                    <div className="bg-white rounded-xl p-8 text-center">
                        <div className="text-4xl mb-4">🔒</div>
                        <p className="text-gray-600">
                            The instructor has disabled answer review for this assignment.
                        </p>
                    </div>
                )}

                {/* Footer Actions */}
                <div className="mt-8 flex justify-center gap-4">
                    <Link
                        href={`/a/${assignment.code}`}
                        className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
                    >
                        Back to Assignment
                    </Link>
                    <Link
                        href="/dashboard"
                        className="px-6 py-3 bg-amber-500 text-white rounded-lg hover:bg-amber-600 font-semibold"
                    >
                        Go to Dashboard
                    </Link>
                </div>
            </div>
        </div>
    );
}
