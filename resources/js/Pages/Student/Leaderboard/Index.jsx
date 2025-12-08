import { Head, Link } from '@inertiajs/react';
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

export default function Leaderboard({ leaderboard = [], student, currentRank = null }) {
    const containerRef = useRef(null);

    useGSAP(() => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        tl.fromTo('.page-header',
            { opacity: 0, y: -20 },
            { opacity: 1, y: 0, duration: 0.5 }
        )
        .fromTo('.top-three',
            { opacity: 0, scale: 0.9 },
            { opacity: 1, scale: 1, duration: 0.6, stagger: 0.1 },
            '-=0.3'
        )
        .fromTo('.rank-row',
            { opacity: 0, x: -20 },
            { opacity: 1, x: 0, duration: 0.3, stagger: 0.05 },
            '-=0.3'
        );
    }, { scope: containerRef });

    const getRankIcon = (rank) => {
        if (rank === 1) return '🥇';
        if (rank === 2) return '🥈';
        if (rank === 3) return '🥉';
        return rank;
    };

    const getRankBg = (rank) => {
        if (rank === 1) return 'from-amber-400 to-yellow-500';
        if (rank === 2) return 'from-slate-300 to-slate-400';
        if (rank === 3) return 'from-orange-400 to-amber-500';
        return 'from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-600';
    };

    const topThree = leaderboard.slice(0, 3);
    const remaining = leaderboard.slice(3);

    return (
        <>
            <Head title="Leaderboard" />
            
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
                                    <Link href="/student/leaderboard" className="px-4 py-2 rounded-lg text-sm font-medium text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/30">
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
                <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    {/* Page Header */}
                    <div className="page-header text-center mb-10">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl mb-4 shadow-xl">
                            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                        </div>
                        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Class Leaderboard</h1>
                        <p className="text-slate-600 dark:text-slate-400 mt-2">See how you rank among your classmates</p>
                        {currentRank && (
                            <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-indigo-100 dark:bg-indigo-900/30 rounded-full">
                                <span className="text-indigo-700 dark:text-indigo-300 font-medium">Your rank:</span>
                                <span className="text-indigo-900 dark:text-indigo-100 font-bold text-lg">#{currentRank}</span>
                            </div>
                        )}
                    </div>

                    {/* Top 3 Podium */}
                    {topThree.length > 0 && (
                        <div className="flex items-end justify-center gap-4 mb-10">
                            {/* 2nd Place */}
                            {topThree[1] && (
                                <div className="top-three flex-1 max-w-[140px]">
                                    <div className={`bg-white dark:bg-slate-800 rounded-2xl p-4 shadow-xl text-center ${topThree[1].id === student?.id ? 'ring-2 ring-indigo-500' : ''}`}>
                                        <div className="text-3xl mb-2">🥈</div>
                                        <div className="w-12 h-12 bg-gradient-to-br from-slate-300 to-slate-400 rounded-full flex items-center justify-center mx-auto mb-2 text-white font-bold text-lg">
                                            {topThree[1].name?.charAt(0)?.toUpperCase()}
                                        </div>
                                        <p className="font-semibold text-slate-900 dark:text-white text-sm truncate">
                                            {topThree[1].name}
                                            {topThree[1].id === student?.id && <span className="text-indigo-500"> (You)</span>}
                                        </p>
                                        <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">{topThree[1].points} pts</p>
                                    </div>
                                    <div className="h-16 bg-gradient-to-t from-slate-300 to-slate-200 dark:from-slate-600 dark:to-slate-500 rounded-b-xl mt-1" />
                                </div>
                            )}

                            {/* 1st Place */}
                            {topThree[0] && (
                                <div className="top-three flex-1 max-w-[160px]">
                                    <div className={`bg-white dark:bg-slate-800 rounded-2xl p-5 shadow-xl text-center ${topThree[0].id === student?.id ? 'ring-2 ring-indigo-500' : ''}`}>
                                        <div className="text-4xl mb-2">🥇</div>
                                        <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-yellow-500 rounded-full flex items-center justify-center mx-auto mb-2 text-white font-bold text-xl shadow-lg">
                                            {topThree[0].name?.charAt(0)?.toUpperCase()}
                                        </div>
                                        <p className="font-bold text-slate-900 dark:text-white truncate">
                                            {topThree[0].name}
                                            {topThree[0].id === student?.id && <span className="text-indigo-500"> (You)</span>}
                                        </p>
                                        <p className="text-amber-600 dark:text-amber-400 font-semibold mt-1">{topThree[0].points} pts</p>
                                    </div>
                                    <div className="h-24 bg-gradient-to-t from-amber-400 to-yellow-300 dark:from-amber-600 dark:to-yellow-500 rounded-b-xl mt-1" />
                                </div>
                            )}

                            {/* 3rd Place */}
                            {topThree[2] && (
                                <div className="top-three flex-1 max-w-[140px]">
                                    <div className={`bg-white dark:bg-slate-800 rounded-2xl p-4 shadow-xl text-center ${topThree[2].id === student?.id ? 'ring-2 ring-indigo-500' : ''}`}>
                                        <div className="text-3xl mb-2">🥉</div>
                                        <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-amber-500 rounded-full flex items-center justify-center mx-auto mb-2 text-white font-bold text-lg">
                                            {topThree[2].name?.charAt(0)?.toUpperCase()}
                                        </div>
                                        <p className="font-semibold text-slate-900 dark:text-white text-sm truncate">
                                            {topThree[2].name}
                                            {topThree[2].id === student?.id && <span className="text-indigo-500"> (You)</span>}
                                        </p>
                                        <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">{topThree[2].points} pts</p>
                                    </div>
                                    <div className="h-10 bg-gradient-to-t from-orange-400 to-amber-300 dark:from-orange-600 dark:to-amber-500 rounded-b-xl mt-1" />
                                </div>
                            )}
                        </div>
                    )}

                    {/* Remaining Rankings */}
                    {remaining.length > 0 && (
                        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl overflow-hidden">
                            <div className="divide-y divide-slate-100 dark:divide-slate-700">
                                {remaining.map((entry, index) => (
                                    <div 
                                        key={entry.id} 
                                        className={`rank-row flex items-center gap-4 p-4 ${entry.id === student?.id ? 'bg-indigo-50 dark:bg-indigo-900/20' : 'hover:bg-slate-50 dark:hover:bg-slate-700/50'} transition-colors`}
                                    >
                                        <div className="w-10 h-10 bg-slate-100 dark:bg-slate-700 rounded-full flex items-center justify-center font-bold text-slate-600 dark:text-slate-400">
                                            {entry.rank || index + 4}
                                        </div>
                                        <div className="w-10 h-10 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
                                            {entry.name?.charAt(0)?.toUpperCase()}
                                        </div>
                                        <div className="flex-1">
                                            <p className={`font-medium ${entry.id === student?.id ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-900 dark:text-white'}`}>
                                                {entry.name}
                                                {entry.id === student?.id && <span className="ml-1">(You)</span>}
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-bold text-slate-900 dark:text-white">{entry.points}</p>
                                            <p className="text-xs text-slate-500 dark:text-slate-400">points</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {leaderboard.length === 0 && (
                        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-12 text-center">
                            <div className="w-20 h-20 bg-slate-100 dark:bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-10 h-10 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                </svg>
                            </div>
                            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">No Rankings Yet</h3>
                            <p className="text-slate-500 dark:text-slate-400">Complete quizzes to start competing!</p>
                        </div>
                    )}
                </main>
            </div>
        </>
    );
}
