import { Head, Link } from '@inertiajs/react';
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

export default function Achievements({ achievements = [], stats = {}, student }) {
    const containerRef = useRef(null);

    useGSAP(() => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        tl.fromTo('.page-header',
            { opacity: 0, y: -20 },
            { opacity: 1, y: 0, duration: 0.5 }
        )
        .fromTo('.stats-card',
            { opacity: 0, scale: 0.95 },
            { opacity: 1, scale: 1, duration: 0.4, stagger: 0.1 },
            '-=0.3'
        )
        .fromTo('.achievement-card',
            { opacity: 0, y: 20, scale: 0.98 },
            { opacity: 1, y: 0, scale: 1, duration: 0.3, stagger: 0.05 },
            '-=0.2'
        );
    }, { scope: containerRef });

    const unlockedAchievements = achievements.filter(a => a.unlocked);
    const lockedAchievements = achievements.filter(a => !a.unlocked);

    return (
        <>
            <Head title="My Achievements" />
            
            <div ref={containerRef} className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
                {/* Navigation */}
                <nav className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-700 sticky top-0 z-50">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-between h-16">
                            <div className="flex items-center gap-8">
                                <Link href="/student/dashboard" className="flex items-center gap-2">
                                    <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                        </svg>
                                    </div>
                                    <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                                        QuizPlatform
                                    </span>
                                </Link>
                                <div className="hidden md:flex items-center gap-1">
                                    <Link href="/student/dashboard" className="px-4 py-2 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                                        Dashboard
                                    </Link>
                                    <Link href="/student/assignments" className="px-4 py-2 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                                        Assignments
                                    </Link>
                                    <Link href="/student/progress" className="px-4 py-2 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                                        Progress
                                    </Link>
                                    <Link href="/student/leaderboard" className="px-4 py-2 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                                        Leaderboard
                                    </Link>
                                    <Link href="/student/practice" className="px-4 py-2 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                                        Practice
                                    </Link>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <Link href="/student/settings" className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                </Link>
                                <div className="w-9 h-9 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-sm shadow-lg">
                                    {student?.name?.charAt(0)?.toUpperCase() || 'S'}
                                </div>
                            </div>
                        </div>
                    </div>
                </nav>

                {/* Main Content */}
                <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    {/* Page Header */}
                    <div className="page-header text-center mb-10">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-amber-400 to-yellow-500 rounded-2xl mb-4 shadow-xl">
                            <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                        </div>
                        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">My Achievements</h1>
                        <p className="text-slate-600 dark:text-slate-400 mt-2">Track your badges and accomplishments</p>
                    </div>

                    {/* Stats Overview */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
                        <div className="stats-card bg-white dark:bg-slate-800 rounded-2xl p-5 shadow-lg text-center">
                            <div className="text-3xl font-bold text-amber-500">{unlockedAchievements.length}</div>
                            <div className="text-sm text-slate-500 dark:text-slate-400 mt-1">Badges Earned</div>
                        </div>
                        <div className="stats-card bg-white dark:bg-slate-800 rounded-2xl p-5 shadow-lg text-center">
                            <div className="text-3xl font-bold text-indigo-500">{stats.totalPoints || 0}</div>
                            <div className="text-sm text-slate-500 dark:text-slate-400 mt-1">Total Points</div>
                        </div>
                        <div className="stats-card bg-white dark:bg-slate-800 rounded-2xl p-5 shadow-lg text-center">
                            <div className="text-3xl font-bold text-emerald-500">{stats.perfectScores || 0}</div>
                            <div className="text-sm text-slate-500 dark:text-slate-400 mt-1">Perfect Scores</div>
                        </div>
                        <div className="stats-card bg-white dark:bg-slate-800 rounded-2xl p-5 shadow-lg text-center">
                            <div className="text-3xl font-bold text-orange-500">{stats.bestStreak || 0}</div>
                            <div className="text-sm text-slate-500 dark:text-slate-400 mt-1">Best Streak</div>
                        </div>
                    </div>

                    {/* Unlocked Achievements */}
                    <div className="mb-10">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-8 h-8 bg-amber-100 dark:bg-amber-900/30 rounded-lg flex items-center justify-center">
                                <svg className="w-5 h-5 text-amber-600 dark:text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Unlocked ({unlockedAchievements.length})</h2>
                        </div>

                        {unlockedAchievements.length > 0 ? (
                            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {unlockedAchievements.map((achievement) => (
                                    <div 
                                        key={achievement.id}
                                        className="achievement-card bg-gradient-to-br from-amber-50 to-yellow-50 dark:from-amber-900/20 dark:to-yellow-900/20 border-2 border-amber-300 dark:border-amber-700 rounded-2xl p-6 shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
                                    >
                                        <div className="flex flex-col items-center text-center">
                                            <div className="w-20 h-20 bg-gradient-to-br from-amber-400 via-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center text-5xl shadow-2xl mb-4 transform hover:scale-110 transition-transform">
                                                {achievement.icon}
                                            </div>
                                            <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-1">{achievement.name}</h3>
                                            <p className="text-sm text-slate-600 dark:text-slate-400 mb-3 line-clamp-2">{achievement.description}</p>
                                            {achievement.unlockedAt && (
                                                <p className="text-xs text-amber-600 dark:text-amber-400 flex items-center justify-center gap-1">
                                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                                        <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v2a1 1 0 001 1h1v3H4a2 2 0 00-2 2v2a1 1 0 001 1h1v1a1 1 0 102 0v-1h8v1a1 1 0 102 0v-1h1a1 1 0 001-1v-2a1 1 0 00-1-1h-1v-3h1a1 1 0 001-1V6a2 2 0 00-2-2h-1V3a1 1 0 00-1-1H6zm2 5a1 1 0 011 1v3a1 1 0 11-2 0V8a1 1 0 011-1z" clipRule="evenodd" />
                                                    </svg>
                                                    {new Date(achievement.unlockedAt).toLocaleDateString()}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-12 text-center">
                                <div className="w-20 h-20 bg-slate-100 dark:bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <svg className="w-10 h-10 text-slate-400" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                </div>
                                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">No Badges Yet</h3>
                                <p className="text-slate-500 dark:text-slate-400">Complete quizzes to start earning badges!</p>
                            </div>
                        )}
                    </div>

                    {/* Locked Achievements */}
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-8 h-8 bg-slate-100 dark:bg-slate-700 rounded-lg flex items-center justify-center">
                                <svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                </svg>
                            </div>
                            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Locked ({lockedAchievements.length})</h2>
                        </div>

                        {lockedAchievements.length > 0 ? (
                            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {lockedAchievements.map((achievement) => (
                                    <div 
                                        key={achievement.id}
                                        className="achievement-card bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-700 border-2 border-slate-300 dark:border-slate-600 rounded-2xl p-6 shadow-lg opacity-80 hover:opacity-95 transition-all"
                                    >
                                        <div className="flex flex-col items-center text-center">
                                            <div className="w-20 h-20 bg-gradient-to-br from-slate-300 to-slate-400 dark:from-slate-600 dark:to-slate-700 rounded-2xl flex items-center justify-center text-5xl shadow-lg mb-4 grayscale">
                                                {achievement.icon}
                                            </div>
                                            <h3 className="font-bold text-lg text-slate-700 dark:text-slate-300 mb-1">{achievement.name}</h3>
                                            <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 line-clamp-2">{achievement.description}</p>
                                            {achievement.progress !== undefined && achievement.target && (
                                                <div className="w-full">
                                                    <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400 mb-2">
                                                        <span className="font-medium">Progress</span>
                                                        <span className="font-bold">{achievement.progress}/{achievement.target}</span>
                                                    </div>
                                                    <div className="h-3 bg-slate-300 dark:bg-slate-600 rounded-full overflow-hidden shadow-inner">
                                                        <div 
                                                            className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-500"
                                                            style={{ width: `${Math.min((achievement.progress / achievement.target) * 100, 100)}%` }}
                                                        />
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-12 text-center">
                                <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <svg className="w-10 h-10 text-emerald-600 dark:text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">All Achievements Unlocked!</h3>
                                <p className="text-slate-500 dark:text-slate-400">You're a true champion! 🏆</p>
                            </div>
                        )}
                    </div>
                </main>
            </div>
        </>
    );
}
