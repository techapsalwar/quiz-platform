import { Head, Link, useForm, router, usePage } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

export default function StudentDashboard({
    stats,
    pendingAssignments,
    recentResults,
    subjectProgress,
    achievements,
    leaderboard,
    recentActivity,
    student,
}) {
    const containerRef = useRef(null);
    const [joinCode, setJoinCode] = useState('');
    const [isJoining, setIsJoining] = useState(false);
    const [joinError, setJoinError] = useState('');
    const { errors } = usePage().props;

    useGSAP(() => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        tl.fromTo('.welcome-section',
            { opacity: 0, y: -30 },
            { opacity: 1, y: 0, duration: 0.6 }
        )
        .fromTo('.stat-card',
            { opacity: 0, y: 40, scale: 0.95 },
            { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.1 },
            '-=0.3'
        )
        .fromTo('.join-quiz-section',
            { opacity: 0, x: -30 },
            { opacity: 1, x: 0, duration: 0.5 },
            '-=0.3'
        )
        .fromTo('.content-card',
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.5, stagger: 0.08 },
            '-=0.3'
        )
        .fromTo('.sidebar-card',
            { opacity: 0, x: 30 },
            { opacity: 1, x: 0, duration: 0.5, stagger: 0.1 },
            '-=0.4'
        );
    }, { scope: containerRef });

    const handleJoinQuiz = (e) => {
        e.preventDefault();
        if (!joinCode.trim()) return;
        
        setIsJoining(true);
        setJoinError('');
        
        router.post('/sessions/join', {
            code: joinCode.trim().toUpperCase()
        }, {
            preserveScroll: true,
            onError: (errors) => {
                setJoinError(errors.code || errors.error || 'Invalid code. Please try again.');
            },
            onFinish: () => setIsJoining(false)
        });
    };

    const getUrgencyBadge = (urgency) => {
        const badges = {
            overdue: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
            critical: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400',
            high: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
            normal: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
            none: 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400',
        };
        return badges[urgency] || badges.none;
    };

    const getUrgencyLabel = (urgency) => {
        const labels = {
            overdue: 'Overdue',
            critical: 'Due Soon!',
            high: 'Due Tomorrow',
            normal: 'Upcoming',
            none: 'No Deadline',
        };
        return labels[urgency] || 'Upcoming';
    };

    const getMasteryColor = (level) => {
        const colors = {
            Advanced: 'from-emerald-500 to-green-500',
            Intermediate: 'from-blue-500 to-cyan-500',
            Beginner: 'from-yellow-500 to-orange-500',
            Novice: 'from-gray-400 to-gray-500',
        };
        return colors[level] || colors.Novice;
    };

    const getScoreColor = (score) => {
        if (score >= 90) return 'text-emerald-600 dark:text-emerald-400';
        if (score >= 70) return 'text-blue-600 dark:text-blue-400';
        if (score >= 50) return 'text-yellow-600 dark:text-yellow-400';
        return 'text-red-600 dark:text-red-400';
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        const now = new Date();
        const diff = date - now;
        const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
        
        if (days < 0) return `${Math.abs(days)} days overdue`;
        if (days === 0) return 'Due today';
        if (days === 1) return 'Due tomorrow';
        return `Due in ${days} days`;
    };

    const formatTimeAgo = (dateString) => {
        const date = new Date(dateString);
        const now = new Date();
        const diff = now - date;
        const minutes = Math.floor(diff / 60000);
        const hours = Math.floor(diff / 3600000);
        const days = Math.floor(diff / 86400000);

        if (minutes < 60) return `${minutes}m ago`;
        if (hours < 24) return `${hours}h ago`;
        return `${days}d ago`;
    };

    return (
        <>
            <Head title="Student Dashboard" />
            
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
                                    <Link href="/student/dashboard" className="px-4 py-2 rounded-lg text-sm font-medium text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/30">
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
                                <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-amber-100 to-yellow-100 dark:from-amber-900/30 dark:to-yellow-900/30 rounded-full">
                                    <svg className="w-5 h-5 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                    <span className="text-sm font-bold text-amber-700 dark:text-amber-400">{stats.points} pts</span>
                                </div>
                                <Link href="/student/settings" className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                </Link>
                                <div className="flex items-center gap-3">
                                    <div className="w-9 h-9 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-sm shadow-lg">
                                        {student.name?.charAt(0)?.toUpperCase() || 'S'}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </nav>

                {/* Main Content */}
                <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    {/* Welcome Section */}
                    <div className="welcome-section mb-8">
                        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
                            Welcome back, {student.name?.split(' ')[0]}! 👋
                        </h1>
                        <p className="mt-1 text-slate-600 dark:text-slate-400">
                            {stats.streak > 0 
                                ? `You're on a ${stats.streak}-day streak! Keep it up!` 
                                : "Start your learning journey today!"}
                        </p>
                    </div>

                    {/* Stats Cards */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                        <div className="stat-card bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl p-5 text-white shadow-xl shadow-blue-500/20">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-blue-100 text-sm font-medium">Quizzes Taken</p>
                                    <p className="text-3xl font-bold mt-1">{stats.quizzesTaken}</p>
                                </div>
                                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                                    </svg>
                                </div>
                            </div>
                            <div className="mt-3 flex items-center gap-1 text-blue-100 text-sm">
                                <span>This week: {stats.quizzesThisWeek}</span>
                            </div>
                        </div>

                        <div className="stat-card bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl p-5 text-white shadow-xl shadow-emerald-500/20">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-emerald-100 text-sm font-medium">Average Score</p>
                                    <p className="text-3xl font-bold mt-1">{stats.averageScore}%</p>
                                </div>
                                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                    </svg>
                                </div>
                            </div>
                            <div className="mt-3 flex items-center gap-1 text-emerald-100 text-sm">
                                <span>This week: {stats.averageScoreThisWeek}%</span>
                            </div>
                        </div>

                        <div className="stat-card bg-gradient-to-br from-orange-500 to-amber-600 rounded-2xl p-5 text-white shadow-xl shadow-orange-500/20">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-orange-100 text-sm font-medium">Day Streak</p>
                                    <p className="text-3xl font-bold mt-1">{stats.streak}</p>
                                </div>
                                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" />
                                    </svg>
                                </div>
                            </div>
                            <div className="mt-3 flex items-center gap-1 text-orange-100 text-sm">
                                <span>Best: {stats.bestStreak} days</span>
                            </div>
                        </div>

                        <div className="stat-card bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl p-5 text-white shadow-xl shadow-purple-500/20">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-purple-100 text-sm font-medium">Class Rank</p>
                                    <p className="text-3xl font-bold mt-1">#{stats.classRank}</p>
                                </div>
                                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                                    </svg>
                                </div>
                            </div>
                            <div className="mt-3 flex items-center gap-1 text-purple-100 text-sm">
                                <span>of {stats.totalStudents} students</span>
                            </div>
                        </div>
                    </div>

                    {/* Join Quiz Section */}
                    <div className="join-quiz-section bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-2xl p-6 mb-8 shadow-xl">
                        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                            <div className="text-white">
                                <h2 className="text-2xl font-bold flex items-center gap-2">
                                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                                    </svg>
                                    Join a Live Quiz
                                </h2>
                                <p className="text-indigo-100 mt-1">Enter the quiz code provided by your teacher</p>
                            </div>
                            <div className="w-full md:w-auto">
                                <form onSubmit={handleJoinQuiz} className="flex gap-3">
                                    <input
                                        type="text"
                                        value={joinCode}
                                        onChange={(e) => {
                                            setJoinCode(e.target.value.toUpperCase());
                                            setJoinError(''); // Clear error on input change
                                        }}
                                        placeholder="Enter code (e.g., ABC123)"
                                        className={`flex-1 md:w-56 px-4 py-3 rounded-xl bg-white/20 backdrop-blur-sm border ${joinError ? 'border-red-300 ring-2 ring-red-300' : 'border-white/30'} text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 font-mono text-lg tracking-wider uppercase`}
                                        maxLength={10}
                                    />
                                    <button
                                        type="submit"
                                        disabled={isJoining || !joinCode.trim()}
                                        className="px-6 py-3 bg-white text-indigo-600 font-bold rounded-xl hover:bg-indigo-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
                                    >
                                        {isJoining ? 'Joining...' : 'Join Quiz'}
                                    </button>
                                </form>
                                {joinError && (
                                    <div className="mt-2 flex items-center gap-2 text-white bg-red-500/30 backdrop-blur-sm rounded-lg px-3 py-2">
                                        <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        <span className="text-sm font-medium">{joinError}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Main Grid */}
                    <div className="grid lg:grid-cols-3 gap-6">
                        {/* Left Column - 2/3 width */}
                        <div className="lg:col-span-2 space-y-6">
                            {/* Pending Assignments */}
                            <div className="content-card bg-white dark:bg-slate-800 rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-slate-900/50 overflow-hidden">
                                <div className="p-6 border-b border-slate-100 dark:border-slate-700">
                                    <div className="flex items-center justify-between">
                                        <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                            <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                            Pending Assignments
                                        </h2>
                                        <Link href="/student/assignments" className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline">
                                            View all
                                        </Link>
                                    </div>
                                </div>
                                <div className="divide-y divide-slate-100 dark:divide-slate-700">
                                    {pendingAssignments.length > 0 ? (
                                        pendingAssignments.map((assignment, index) => (
                                            <div key={assignment.id} className="p-4 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                                                <div className="flex items-center justify-between">
                                                    <div className="flex-1">
                                                        <div className="flex items-center gap-2">
                                                            <h3 className="font-semibold text-slate-900 dark:text-white">
                                                                {assignment.title}
                                                            </h3>
                                                            <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${getUrgencyBadge(assignment.urgency)}`}>
                                                                {getUrgencyLabel(assignment.urgency)}
                                                            </span>
                                                        </div>
                                                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                                                            {assignment.subject} • {assignment.questionCount} questions
                                                        </p>
                                                        {assignment.dueDate && (
                                                            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
                                                                {formatDate(assignment.dueDate)}
                                                            </p>
                                                        )}
                                                    </div>
                                                    <Link
                                                        href={`/assignments/${assignment.id}/start`}
                                                        className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors"
                                                    >
                                                        Start
                                                    </Link>
                                                </div>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="p-8 text-center">
                                            <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                                                <svg className="w-8 h-8 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                </svg>
                                            </div>
                                            <p className="text-slate-600 dark:text-slate-400 font-medium">All caught up!</p>
                                            <p className="text-sm text-slate-500 dark:text-slate-500 mt-1">No pending assignments</p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Subject Progress */}
                            <div className="content-card bg-white dark:bg-slate-800 rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-slate-900/50 overflow-hidden">
                                <div className="p-6 border-b border-slate-100 dark:border-slate-700">
                                    <div className="flex items-center justify-between">
                                        <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                            <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                            </svg>
                                            Subject Progress
                                        </h2>
                                        <Link href="/student/progress" className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline">
                                            View details
                                        </Link>
                                    </div>
                                </div>
                                <div className="p-6 space-y-5">
                                    {subjectProgress.length > 0 ? (
                                        subjectProgress.map((subject, index) => (
                                            <div key={index}>
                                                <div className="flex items-center justify-between mb-2">
                                                    <div className="flex items-center gap-2">
                                                        <span className="font-medium text-slate-900 dark:text-white">{subject.subject}</span>
                                                        <span className={`px-2 py-0.5 text-xs font-medium rounded-full bg-gradient-to-r ${getMasteryColor(subject.mastery)} text-white`}>
                                                            {subject.mastery}
                                                        </span>
                                                    </div>
                                                    <span className="text-sm font-semibold text-slate-600 dark:text-slate-400">
                                                        {subject.averageScore}%
                                                    </span>
                                                </div>
                                                <div className="h-3 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                                                    <div 
                                                        className={`h-full bg-gradient-to-r ${getMasteryColor(subject.mastery)} rounded-full transition-all duration-500`}
                                                        style={{ width: `${subject.averageScore}%` }}
                                                    />
                                                </div>
                                                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                                                    {subject.quizzesCompleted} quizzes completed
                                                </p>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="text-center py-8">
                                            <p className="text-slate-500 dark:text-slate-400">Complete quizzes to see your progress</p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Recent Results */}
                            <div className="content-card bg-white dark:bg-slate-800 rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-slate-900/50 overflow-hidden">
                                <div className="p-6 border-b border-slate-100 dark:border-slate-700">
                                    <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                        <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        Recent Results
                                    </h2>
                                </div>
                                <div className="divide-y divide-slate-100 dark:divide-slate-700">
                                    {recentResults.length > 0 ? (
                                        recentResults.map((result, index) => (
                                            <div key={result.id} className="p-4 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                                                <div className="flex items-center justify-between">
                                                    <div>
                                                        <h3 className="font-semibold text-slate-900 dark:text-white">{result.quizTitle}</h3>
                                                        <p className="text-sm text-slate-500 dark:text-slate-400">
                                                            {result.subject} • {formatTimeAgo(result.completedAt)}
                                                        </p>
                                                    </div>
                                                    <div className="text-right">
                                                        <p className={`text-2xl font-bold ${getScoreColor(result.score)}`}>
                                                            {result.score}%
                                                        </p>
                                                        <p className="text-xs text-slate-500 dark:text-slate-400">
                                                            {result.correctAnswers}/{result.totalQuestions} correct
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="p-8 text-center">
                                            <p className="text-slate-500 dark:text-slate-400">No quiz results yet</p>
                                            <p className="text-sm text-slate-400 dark:text-slate-500 mt-1">Complete a quiz to see your results</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Right Column - 1/3 width */}
                        <div className="space-y-6">
                            {/* Achievements */}
                            <div className="sidebar-card bg-white dark:bg-slate-800 rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-slate-900/50 overflow-hidden">
                                <div className="p-6 border-b border-slate-100 dark:border-slate-700">
                                    <div className="flex items-center justify-between">
                                        <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                            <svg className="w-5 h-5 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                            </svg>
                                            Achievements
                                        </h2>
                                        <Link href="/student/achievements" className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline">
                                            All badges
                                        </Link>
                                    </div>
                                </div>
                                <div className="p-4 space-y-3">
                                    {achievements.slice(0, 4).map((achievement, index) => (
                                        <div 
                                            key={achievement.id} 
                                            className={`flex items-center gap-3 p-3 rounded-xl ${achievement.unlocked ? 'bg-amber-50 dark:bg-amber-900/20' : 'bg-slate-50 dark:bg-slate-700/50 opacity-60'}`}
                                        >
                                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${achievement.unlocked ? 'bg-amber-100 dark:bg-amber-900/40' : 'bg-slate-200 dark:bg-slate-600'}`}>
                                                {achievement.icon}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="font-semibold text-slate-900 dark:text-white text-sm truncate">
                                                    {achievement.name}
                                                </p>
                                                <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                                                    {achievement.description}
                                                </p>
                                                {!achievement.unlocked && achievement.progress !== undefined && (
                                                    <div className="mt-1.5 h-1.5 bg-slate-200 dark:bg-slate-600 rounded-full overflow-hidden">
                                                        <div 
                                                            className="h-full bg-indigo-500 rounded-full"
                                                            style={{ width: `${(achievement.progress / achievement.target) * 100}%` }}
                                                        />
                                                    </div>
                                                )}
                                            </div>
                                            {achievement.unlocked && (
                                                <svg className="w-5 h-5 text-amber-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                                </svg>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Class Leaderboard */}
                            <div className="sidebar-card bg-white dark:bg-slate-800 rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-slate-900/50 overflow-hidden">
                                <div className="p-6 border-b border-slate-100 dark:border-slate-700">
                                    <div className="flex items-center justify-between">
                                        <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                            <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                            </svg>
                                            Class Leaderboard
                                        </h2>
                                        <Link href="/student/leaderboard" className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline">
                                            Full list
                                        </Link>
                                    </div>
                                </div>
                                <div className="divide-y divide-slate-100 dark:divide-slate-700">
                                    {leaderboard.slice(0, 5).map((entry, index) => (
                                        <div 
                                            key={entry.id} 
                                            className={`flex items-center gap-3 p-4 ${entry.id === student.id ? 'bg-indigo-50 dark:bg-indigo-900/20' : ''}`}
                                        >
                                            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                                                index === 0 ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400' :
                                                index === 1 ? 'bg-slate-200 text-slate-700 dark:bg-slate-600 dark:text-slate-300' :
                                                index === 2 ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-400' :
                                                'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-400'
                                            }`}>
                                                {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : entry.rank}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className={`font-medium truncate ${entry.id === student.id ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-900 dark:text-white'}`}>
                                                    {entry.name} {entry.id === student.id && '(You)'}
                                                </p>
                                            </div>
                                            <div className="text-right">
                                                <p className="font-bold text-slate-900 dark:text-white">{entry.points}</p>
                                                <p className="text-xs text-slate-500 dark:text-slate-400">pts</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Recent Activity */}
                            <div className="sidebar-card bg-white dark:bg-slate-800 rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-slate-900/50 overflow-hidden">
                                <div className="p-6 border-b border-slate-100 dark:border-slate-700">
                                    <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                        <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        Recent Activity
                                    </h2>
                                </div>
                                <div className="p-4 space-y-3">
                                    {recentActivity.length > 0 ? (
                                        recentActivity.slice(0, 5).map((activity, index) => (
                                            <div key={index} className="flex items-start gap-3">
                                                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                                                    activity.type === 'quiz' ? 'bg-blue-100 dark:bg-blue-900/30' : 'bg-green-100 dark:bg-green-900/30'
                                                }`}>
                                                    {activity.type === 'quiz' ? (
                                                        <svg className="w-4 h-4 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                                        </svg>
                                                    ) : (
                                                        <svg className="w-4 h-4 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                        </svg>
                                                    )}
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-sm text-slate-900 dark:text-white">
                                                        {activity.description}
                                                    </p>
                                                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                                                        {formatTimeAgo(activity.timestamp)}
                                                    </p>
                                                </div>
                                            </div>
                                        ))
                                    ) : (
                                        <p className="text-sm text-slate-500 dark:text-slate-400 text-center py-4">
                                            No recent activity
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </>
    );
}
