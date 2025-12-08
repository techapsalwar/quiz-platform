import { Head, Link, useForm } from '@inertiajs/react';
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

export default function Settings({ student, notifications = {} }) {
    const containerRef = useRef(null);
    
    const { data, setData, post, processing, errors } = useForm({
        name: student?.name || '',
        email: student?.email || '',
        current_password: '',
        new_password: '',
        new_password_confirmation: '',
        email_notifications: notifications.email ?? true,
        push_notifications: notifications.push ?? true,
        assignment_reminders: notifications.assignment_reminders ?? true,
        leaderboard_updates: notifications.leaderboard_updates ?? false,
    });

    useGSAP(() => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        tl.fromTo('.page-header',
            { opacity: 0, y: -20 },
            { opacity: 1, y: 0, duration: 0.5 }
        )
        .fromTo('.settings-card',
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.4, stagger: 0.1 },
            '-=0.3'
        );
    }, { scope: containerRef });

    const handleProfileSubmit = (e) => {
        e.preventDefault();
        post('/student/settings/profile');
    };

    const handlePasswordSubmit = (e) => {
        e.preventDefault();
        post('/student/settings/password');
    };

    const handleNotificationsSubmit = (e) => {
        e.preventDefault();
        post('/student/settings/notifications');
    };

    return (
        <>
            <Head title="Settings" />
            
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
                                <Link href="/student/settings" className="p-2 rounded-lg text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/30">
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
                    <div className="page-header mb-8">
                        <div className="flex items-center gap-4 mb-2">
                            <Link href="/student/dashboard" className="p-2 rounded-lg hover:bg-white dark:hover:bg-slate-800 transition-colors">
                                <svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                </svg>
                            </Link>
                            <div>
                                <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Settings</h1>
                                <p className="text-slate-600 dark:text-slate-400 mt-1">Manage your account and preferences</p>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6">
                        {/* Profile Settings */}
                        <div className="settings-card bg-white dark:bg-slate-800 rounded-2xl shadow-xl overflow-hidden">
                            <div className="p-6 border-b border-slate-100 dark:border-slate-700">
                                <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                    <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                    Profile Information
                                </h2>
                            </div>
                            <form onSubmit={handleProfileSubmit} className="p-6 space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                        Full Name
                                    </label>
                                    <input
                                        type="text"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                    />
                                    {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                        Email Address
                                    </label>
                                    <input
                                        type="email"
                                        value={data.email}
                                        onChange={(e) => setData('email', e.target.value)}
                                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                    />
                                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                                </div>
                                <div className="pt-2">
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="px-6 py-2.5 bg-indigo-600 text-white font-medium rounded-xl hover:bg-indigo-700 transition-colors disabled:opacity-50"
                                    >
                                        {processing ? 'Saving...' : 'Save Changes'}
                                    </button>
                                </div>
                            </form>
                        </div>

                        {/* Password Settings */}
                        <div className="settings-card bg-white dark:bg-slate-800 rounded-2xl shadow-xl overflow-hidden">
                            <div className="p-6 border-b border-slate-100 dark:border-slate-700">
                                <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                    <svg className="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                    </svg>
                                    Change Password
                                </h2>
                            </div>
                            <form onSubmit={handlePasswordSubmit} className="p-6 space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                        Current Password
                                    </label>
                                    <input
                                        type="password"
                                        value={data.current_password}
                                        onChange={(e) => setData('current_password', e.target.value)}
                                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                    />
                                    {errors.current_password && <p className="text-red-500 text-sm mt-1">{errors.current_password}</p>}
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                        New Password
                                    </label>
                                    <input
                                        type="password"
                                        value={data.new_password}
                                        onChange={(e) => setData('new_password', e.target.value)}
                                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                    />
                                    {errors.new_password && <p className="text-red-500 text-sm mt-1">{errors.new_password}</p>}
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                        Confirm New Password
                                    </label>
                                    <input
                                        type="password"
                                        value={data.new_password_confirmation}
                                        onChange={(e) => setData('new_password_confirmation', e.target.value)}
                                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                    />
                                </div>
                                <div className="pt-2">
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="px-6 py-2.5 bg-amber-600 text-white font-medium rounded-xl hover:bg-amber-700 transition-colors disabled:opacity-50"
                                    >
                                        {processing ? 'Updating...' : 'Update Password'}
                                    </button>
                                </div>
                            </form>
                        </div>

                        {/* Notification Settings */}
                        <div className="settings-card bg-white dark:bg-slate-800 rounded-2xl shadow-xl overflow-hidden">
                            <div className="p-6 border-b border-slate-100 dark:border-slate-700">
                                <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                    <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                                    </svg>
                                    Notifications
                                </h2>
                            </div>
                            <form onSubmit={handleNotificationsSubmit} className="p-6 space-y-4">
                                <div className="flex items-center justify-between py-3">
                                    <div>
                                        <p className="font-medium text-slate-900 dark:text-white">Email Notifications</p>
                                        <p className="text-sm text-slate-500 dark:text-slate-400">Receive updates via email</p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => setData('email_notifications', !data.email_notifications)}
                                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                                            data.email_notifications ? 'bg-indigo-600' : 'bg-slate-200 dark:bg-slate-600'
                                        }`}
                                    >
                                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                                            data.email_notifications ? 'translate-x-6' : 'translate-x-1'
                                        }`} />
                                    </button>
                                </div>
                                <div className="flex items-center justify-between py-3 border-t border-slate-100 dark:border-slate-700">
                                    <div>
                                        <p className="font-medium text-slate-900 dark:text-white">Push Notifications</p>
                                        <p className="text-sm text-slate-500 dark:text-slate-400">Receive browser notifications</p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => setData('push_notifications', !data.push_notifications)}
                                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                                            data.push_notifications ? 'bg-indigo-600' : 'bg-slate-200 dark:bg-slate-600'
                                        }`}
                                    >
                                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                                            data.push_notifications ? 'translate-x-6' : 'translate-x-1'
                                        }`} />
                                    </button>
                                </div>
                                <div className="flex items-center justify-between py-3 border-t border-slate-100 dark:border-slate-700">
                                    <div>
                                        <p className="font-medium text-slate-900 dark:text-white">Assignment Reminders</p>
                                        <p className="text-sm text-slate-500 dark:text-slate-400">Get reminded about upcoming assignments</p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => setData('assignment_reminders', !data.assignment_reminders)}
                                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                                            data.assignment_reminders ? 'bg-indigo-600' : 'bg-slate-200 dark:bg-slate-600'
                                        }`}
                                    >
                                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                                            data.assignment_reminders ? 'translate-x-6' : 'translate-x-1'
                                        }`} />
                                    </button>
                                </div>
                                <div className="flex items-center justify-between py-3 border-t border-slate-100 dark:border-slate-700">
                                    <div>
                                        <p className="font-medium text-slate-900 dark:text-white">Leaderboard Updates</p>
                                        <p className="text-sm text-slate-500 dark:text-slate-400">Get notified of rank changes</p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => setData('leaderboard_updates', !data.leaderboard_updates)}
                                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                                            data.leaderboard_updates ? 'bg-indigo-600' : 'bg-slate-200 dark:bg-slate-600'
                                        }`}
                                    >
                                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                                            data.leaderboard_updates ? 'translate-x-6' : 'translate-x-1'
                                        }`} />
                                    </button>
                                </div>
                                <div className="pt-4">
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="px-6 py-2.5 bg-emerald-600 text-white font-medium rounded-xl hover:bg-emerald-700 transition-colors disabled:opacity-50"
                                    >
                                        {processing ? 'Saving...' : 'Save Preferences'}
                                    </button>
                                </div>
                            </form>
                        </div>

                        {/* Logout */}
                        <div className="settings-card bg-white dark:bg-slate-800 rounded-2xl shadow-xl overflow-hidden">
                            <div className="p-6">
                                <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
                                    <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                    </svg>
                                    Account
                                </h2>
                                <Link
                                    href="/logout"
                                    method="post"
                                    as="button"
                                    className="px-6 py-2.5 bg-red-600 text-white font-medium rounded-xl hover:bg-red-700 transition-colors"
                                >
                                    Sign Out
                                </Link>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </>
    );
}
