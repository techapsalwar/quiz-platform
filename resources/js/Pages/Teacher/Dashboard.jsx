import React, { useState, useRef } from 'react'
import { Head, Link, router } from '@inertiajs/react'
import AppLayout from '@/Layouts/AppLayout'
import { 
    FileQuestion, 
    Radio, 
    Users, 
    Plus, 
    Settings, 
    Activity, 
    BarChart3, 
    Clock, 
    ArrowUp, 
    ArrowDown, 
    Sparkles, 
    Eye,
    Edit2,
    CheckCircle,
    BookOpen,
    Award,
    Target,
    Zap,
    UserPlus,
    Wifi,
    Dumbbell,
    Send,
    ArrowRight
} from 'lucide-react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

gsap.registerPlugin(useGSAP)

export default function TeacherDashboard({ 
    teacher,
    stats, 
    quizzes,
    liveSessions,
    recentPerformances,
    recentActivity,
    assignments,
    enrolledStudents
}) {
    const [activeTab, setActiveTab] = useState('quizzes')
    const [showStudents, setShowStudents] = useState(false)
    const containerRef = useRef(null)
    const headerRef = useRef(null)
    const cardsRef = useRef([])
    const mainContentRef = useRef(null)
    const sidebarRef = useRef(null)

    // GSAP Animations - Optimized for performance
    useGSAP(() => {
        const tl = gsap.timeline()
        
        tl.from(headerRef.current, {
            y: -50,
            opacity: 0,
            duration: 0.6,
            ease: 'power3.out'
        })
        .from(cardsRef.current, {
            scale: 0.9,
            opacity: 0,
            y: 30,
            duration: 0.5,
            stagger: 0.08,
            ease: 'back.out(1.1)'
        }, '-=0.3')
        .from(mainContentRef.current, {
            x: -40,
            opacity: 0,
            duration: 0.6,
            ease: 'power3.out'
        }, '-=0.2')
        .from(sidebarRef.current, {
            x: 40,
            opacity: 0,
            duration: 0.6,
            ease: 'power3.out'
        }, '-=0.4')
    }, { scope: containerRef })

    const addCardToRefs = (el) => {
        if (el && !cardsRef.current.includes(el)) {
            cardsRef.current.push(el)
        }
    }

    // Optimized hover animations
    const handleCardHover = (e, isEntering) => {
        gsap.to(e.currentTarget, {
            scale: isEntering ? 1.03 : 1,
            y: isEntering ? -4 : 0,
            duration: 0.2,
            ease: 'power2.out',
            overwrite: 'auto'
        })
    }

    const metricCards = [
        {
            id: 'quizzes',
            title: 'My Quizzes',
            value: stats.total_quizzes,
            change: stats.quizzes_this_week,
            changeText: 'this week',
            icon: FileQuestion,
            gradient: 'from-blue-500 to-indigo-500'
        },
        {
            id: 'sessions',
            title: 'Live Sessions',
            value: stats.total_sessions,
            change: stats.active_sessions,
            changeText: 'active now',
            icon: Radio,
            gradient: 'from-red-500 to-pink-500',
            pulse: stats.active_sessions > 0
        },
        {
            id: 'students',
            title: 'Students Enrolled',
            value: stats.total_students_enrolled,
            change: stats.students_joined_this_month,
            changeText: 'joined this month',
            icon: Users,
            gradient: 'from-emerald-500 to-teal-500'
        },
        {
            id: 'scores',
            title: 'Avg. Score',
            value: `${stats.avg_score}%`,
            change: stats.score_trend,
            changeText: 'vs last week',
            icon: Award,
            gradient: 'from-amber-500 to-orange-500',
            showTrend: true
        }
    ]

    const getActivityIcon = (type) => {
        const icons = {
            quiz_created: FileQuestion,
            session: Radio,
            completed: CheckCircle,
            default: Activity
        }
        return icons[type] || icons.default
    }

    const getStatusColor = (status) => {
        const colors = {
            active: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
            waiting: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
            completed: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
            draft: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-400',
            expired: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
        }
        return colors[status] || colors.draft
    }

    // Action menu handler
    const handleQuizAction = (action, quizId) => {
        switch(action) {
            case 'practice':
                router.post(`/teacher/quizzes/${quizId}/practice`)
                break
            case 'host':
                router.post(`/teacher/quizzes/${quizId}/host`)
                break
            case 'assign':
                router.post(`/teacher/quizzes/${quizId}/assign`)
                break
            case 'edit':
                router.visit(`/quizzes/${quizId}/edit`)
                break
            case 'view':
                router.visit(`/quizzes/${quizId}`)
                break
        }
    }

    const handleEndSession = (sessionId) => {
        if (confirm('Are you sure you want to end this session?')) {
            router.post(`/sessions/${sessionId}/end`)
        }
    }

    return (
        <AppLayout>
            <Head title="Teacher Dashboard" />

            <div ref={containerRef} className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-slate-900">
                {/* Header */}
                <div ref={headerRef} className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shadow-sm">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                        <div className="flex items-center justify-between flex-wrap gap-4">
                            <div className="flex items-center gap-4">
                                <div className="relative">
                                    <div className="h-16 w-16 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg">
                                        <span className="text-2xl font-bold text-white">
                                            {teacher.name.charAt(0).toUpperCase()}
                                        </span>
                                    </div>
                                    <div className="absolute -bottom-1 -right-1 h-5 w-5 bg-green-500 rounded-full border-2 border-white dark:border-gray-800 flex items-center justify-center">
                                        <Zap className="w-3 h-3 text-white" />
                                    </div>
                                </div>
                                <div>
                                    <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">
                                        Welcome back, {teacher.name.split(' ')[0]}!
                                    </h1>
                                    <div className="flex items-center gap-3 mt-1 flex-wrap">
                                        <span className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-1">
                                            <BookOpen className="w-4 h-4" />
                                            {teacher.organization}
                                        </span>
                                        <span className="text-sm text-blue-600 dark:text-blue-400 flex items-center gap-1">
                                            <Target className="w-4 h-4" />
                                            {stats.completion_rate}% completion
                                        </span>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="flex items-center gap-3 flex-wrap">
                                <Link
                                    href="/quizzes/create"
                                    className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-lg flex items-center gap-2 transition-all shadow-md hover:shadow-lg transform hover:scale-105 whitespace-nowrap"
                                >
                                    <Plus className="w-4 h-4" />
                                    <span className="hidden sm:inline">Create Quiz</span>
                                </Link>
                                <Link
                                    href="/teacher/enroll-student"
                                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg flex items-center gap-2 transition-all shadow-md hover:shadow-lg transform hover:scale-105 whitespace-nowrap"
                                >
                                    <UserPlus className="w-4 h-4" />
                                    <span className="hidden sm:inline">Enroll Student</span>
                                </Link>
                                <Link
                                    href="/teacher/settings"
                                    className="px-4 py-2 bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-900 dark:text-white rounded-lg flex items-center gap-2 transition-all shadow-md hover:shadow-lg"
                                >
                                    <Settings className="w-4 h-4" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    {/* Metric Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        {metricCards.map((card, index) => (
                            <div
                                key={index}
                                ref={addCardToRefs}
                                onMouseEnter={(e) => handleCardHover(e, true)}
                                onMouseLeave={(e) => handleCardHover(e, false)}
                                onClick={() => setShowStudents(card.id === 'students')}
                                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg cursor-pointer overflow-hidden relative group"
                            >
                                <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
                                
                                {card.pulse && (
                                    <div className="absolute top-3 right-3">
                                        <span className="relative flex h-3 w-3">
                                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                            <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                                        </span>
                                    </div>
                                )}

                                <div className="p-6 relative">
                                    <div className="flex items-center justify-between mb-4">
                                        <div className={`p-3 bg-gradient-to-br ${card.gradient} rounded-lg shadow-md`}>
                                            <card.icon className="w-6 h-6 text-white" />
                                        </div>
                                    </div>
                                    
                                    <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                                        {card.title}
                                    </h3>
                                    <p className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                                        {card.value}
                                    </p>
                                    
                                    <div className="flex items-center text-sm">
                                        {card.showTrend ? (
                                            <span className={`flex items-center ${card.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                                {card.change >= 0 ? <ArrowUp className="w-4 h-4" /> : <ArrowDown className="w-4 h-4" />}
                                                {Math.abs(card.change)}%
                                            </span>
                                        ) : (
                                            <span className="text-blue-600 dark:text-blue-400 font-medium">
                                                +{card.change}
                                            </span>
                                        )}
                                        <span className="text-gray-500 dark:text-gray-400 ml-1">
                                            {card.changeText}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {showStudents && (
                        <div className="mb-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                                    <Users className="w-5 h-5 text-emerald-500" />
                                    Enrolled Students
                                </h3>
                                <span className="text-sm text-gray-500 dark:text-gray-400">{enrolledStudents.length} total</span>
                            </div>
                            {enrolledStudents.length > 0 ? (
                                <div className="space-y-3">
                                    {enrolledStudents.map((student) => (
                                        <div key={student.id} className="flex items-center justify-between p-3 rounded-lg border border-gray-100 dark:border-gray-700">
                                            <div>
                                                <p className="font-medium text-gray-900 dark:text-white">{student.name}</p>
                                                <p className="text-sm text-gray-500 dark:text-gray-400">{student.email}</p>
                                            </div>
                                            <div className="text-right text-sm text-gray-500 dark:text-gray-400">
                                                <p>Class: {student.class}</p>
                                                <p>Joined: {student.joined_at}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-sm text-gray-500 dark:text-gray-400">No enrolled students yet.</p>
                            )}
                        </div>
                    )}

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Main Content */}
                        <div ref={mainContentRef} className="lg:col-span-2 space-y-6">
                            {/* Tabs */}
                            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
                                <div className="border-b border-gray-200 dark:border-gray-700">
                                    <nav className="flex">
                                        {[
                                            { id: 'quizzes', label: 'My Quizzes', icon: FileQuestion },
                                            { id: 'sessions', label: 'Live Sessions', icon: Radio },
                                            { id: 'assignments', label: 'Assignments', icon: BookOpen }
                                        ].map((tab) => (
                                            <button
                                                key={tab.id}
                                                onClick={() => setActiveTab(tab.id)}
                                                className={`flex-1 flex items-center justify-center gap-2 px-4 py-4 text-sm font-medium transition-all relative ${
                                                    activeTab === tab.id
                                                        ? 'text-blue-600 dark:text-blue-400'
                                                        : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
                                                }`}
                                            >
                                                <tab.icon className="w-4 h-4" />
                                                {tab.label}
                                                {activeTab === tab.id && (
                                                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 to-indigo-500"></div>
                                                )}
                                            </button>
                                        ))}
                                    </nav>
                                </div>

                                <div className="p-6">
                                    {/* Quizzes Tab */}
                                    {activeTab === 'quizzes' && (
                                        <div className="space-y-4">
                                            {quizzes && quizzes.length > 0 ? (
                                                quizzes.map((quiz) => (
                                                    <div
                                                        key={quiz.id}
                                                        className="flex items-center justify-between p-4 rounded-lg border border-gray-100 dark:border-gray-700 hover:bg-blue-50 dark:hover:bg-blue-900/10 transition-all group"
                                                    >
                                                        <div className="flex items-center gap-4">
                                                            <div className="p-2 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-lg">
                                                                <FileQuestion className="w-5 h-5 text-white" />
                                                            </div>
                                                            <div>
                                                                <h4 className="font-medium text-gray-900 dark:text-white">{quiz.title}</h4>
                                                                <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
                                                                    <span>{quiz.questions_count} q</span>
                                                                    <span>•</span>
                                                                    <span>{quiz.sessions_count} sessions</span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                            <button
                                                                onClick={() => handleQuizAction('practice', quiz.id)}
                                                                className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                                                                title="Practice Solo"
                                                            >
                                                                <Dumbbell className="w-4 h-4" />
                                                            </button>
                                                            <button
                                                                onClick={() => handleQuizAction('host', quiz.id)}
                                                                className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg transition-colors"
                                                                title="Host Live"
                                                            >
                                                                <Wifi className="w-4 h-4" />
                                                            </button>
                                                            <button
                                                                onClick={() => handleQuizAction('assign', quiz.id)}
                                                                className="p-2 text-gray-400 hover:text-purple-600 hover:bg-purple-50 dark:hover:bg-purple-900/20 rounded-lg transition-colors"
                                                                title="Assign"
                                                            >
                                                                <Send className="w-4 h-4" />
                                                            </button>
                                                            <button
                                                                onClick={() => handleQuizAction('edit', quiz.id)}
                                                                className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors"
                                                                title="Edit"
                                                            >
                                                                <Edit2 className="w-4 h-4" />
                                                            </button>
                                                        </div>
                                                    </div>
                                                ))
                                            ) : (
                                                <div className="text-center py-12">
                                                    <FileQuestion className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                                                    <p className="text-gray-500 dark:text-gray-400 mb-4">No quizzes yet</p>
                                                    <Link
                                                        href="/quizzes/create"
                                                        className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all"
                                                    >
                                                        <Plus className="w-4 h-4" />
                                                        Create Your First Quiz
                                                    </Link>
                                                </div>
                                            )}
                                            <div className="text-right pt-2">
                                                <Link
                                                    href="/teacher/quizzes"
                                                    className="text-sm text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1"
                                                >
                                                    View all quizzes
                                                    <ArrowRight className="w-4 h-4" />
                                                </Link>
                                            </div>
                                        </div>
                                    )}

                                    {/* Live Sessions Tab */}
                                    {activeTab === 'sessions' && (
                                        <div className="space-y-4">
                                            {liveSessions && liveSessions.length > 0 ? (
                                                liveSessions.map((session) => (
                                                    <div
                                                        key={session.id}
                                                        className="p-4 rounded-lg border-2 border-green-200 dark:border-green-900/50 bg-green-50 dark:bg-green-900/10"
                                                    >
                                                        <div className="flex items-center justify-between mb-3">
                                                            <div className="flex items-center gap-3">
                                                                <div className="p-2 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg">
                                                                    <Radio className="w-5 h-5 text-white" />
                                                                </div>
                                                                <div>
                                                                    <h4 className="font-medium text-gray-900 dark:text-white">{session.quiz_title}</h4>
                                                                    <p className="text-sm text-gray-500 dark:text-gray-400">
                                                                        Code: <span className="font-mono font-bold text-green-600 dark:text-green-400">{session.code}</span>
                                                                    </p>
                                                                </div>
                                                            </div>
                                                            <span className={`px-3 py-1 text-sm rounded-full ${getStatusColor(session.status)}`}>
                                                                {session.status}
                                                            </span>
                                                        </div>
                                                        <div className="flex items-center justify-between text-sm">
                                                            <div className="flex items-center gap-4 text-gray-600 dark:text-gray-400">
                                                                <span className="flex items-center gap-1">
                                                                    <Users className="w-4 h-4" />
                                                                    {session.participants_count} participants
                                                                </span>
                                                                <span className="flex items-center gap-1">
                                                                    <Target className="w-4 h-4" />
                                                                    Q{session.current_question}
                                                                </span>
                                                            </div>
                                                            <div className="flex items-center gap-2">
                                                                <Link
                                                                    href={`/sessions/${session.id}/host`}
                                                                    className="px-3 py-1 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm transition-colors"
                                                                >
                                                                    View
                                                                </Link>
                                                                <button
                                                                    onClick={() => handleEndSession(session.id)}
                                                                    className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm transition-colors"
                                                                >
                                                                    End
                                                                </button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))
                                            ) : (
                                                <div className="text-center py-12">
                                                    <Radio className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                                                    <p className="text-gray-500 dark:text-gray-400">No active live sessions</p>
                                                </div>
                                            )}
                                        </div>
                                    )}

                                    {/* Assignments Tab */}
                                    {activeTab === 'assignments' && (
                                        <div className="space-y-4">
                                            {assignments && assignments.length > 0 ? (
                                                assignments.map((assignment) => (
                                                    <div
                                                        key={assignment.id}
                                                        className="flex items-center justify-between p-4 rounded-lg border border-gray-100 dark:border-gray-700 hover:bg-purple-50 dark:hover:bg-purple-900/10 transition-all group"
                                                    >
                                                        <div className="flex items-center gap-4">
                                                            <div className="p-2 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg">
                                                                <BookOpen className="w-5 h-5 text-white" />
                                                            </div>
                                                            <div>
                                                                <h4 className="font-medium text-gray-900 dark:text-white">{assignment.title}</h4>
                                                                <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
                                                                    <span>{assignment.attempts_count} attempts</span>
                                                                    {assignment.due_date && (
                                                                        <>
                                                                            <span>•</span>
                                                                            <span>Due: {assignment.due_date}</span>
                                                                        </>
                                                                    )}
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="flex items-center gap-2">
                                                            <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(assignment.status)}`}>
                                                                {assignment.status}
                                                            </span>
                                                            <button className="p-2 text-gray-400 hover:text-blue-600 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors">
                                                                <Eye className="w-4 h-4" />
                                                            </button>
                                                        </div>
                                                    </div>
                                                ))
                                            ) : (
                                                <div className="text-center py-12">
                                                    <BookOpen className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                                                    <p className="text-gray-500 dark:text-gray-400">No assignments yet</p>
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Recent Performance */}
                            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
                                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                                        <BarChart3 className="w-5 h-5 text-blue-500" />
                                        Recent Student Performance
                                    </h3>
                                </div>
                                
                                <div className="divide-y divide-gray-100 dark:divide-gray-700">
                                    {recentPerformances && recentPerformances.length > 0 ? (
                                        recentPerformances.map((perf, idx) => (
                                            <div key={idx} className="p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-center gap-3">
                                                        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center">
                                                            <span className="text-sm font-bold text-white">
                                                                {perf.student_name.charAt(0).toUpperCase()}
                                                            </span>
                                                        </div>
                                                        <div>
                                                            <p className="font-medium text-gray-900 dark:text-white">{perf.student_name}</p>
                                                            <p className="text-sm text-gray-500 dark:text-gray-400">{perf.quiz_title}</p>
                                                        </div>
                                                    </div>
                                                    <div className="text-right">
                                                        <p className={`text-lg font-bold ${perf.score >= 70 ? 'text-green-600' : perf.score >= 50 ? 'text-yellow-600' : 'text-red-600'}`}>
                                                            {perf.score}%
                                                        </p>
                                                        <p className="text-sm text-gray-500 dark:text-gray-400">{perf.submitted_at}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="p-8 text-center">
                                            <BarChart3 className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                                            <p className="text-gray-500 dark:text-gray-400">No responses yet</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div ref={sidebarRef} className="space-y-6">
                            {/* Recent Activity */}
                            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
                                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                                        <Activity className="w-5 h-5 text-purple-500" />
                                        Recent Activity
                                    </h3>
                                </div>
                                
                                <div className="divide-y divide-gray-100 dark:divide-gray-700 max-h-80 overflow-y-auto">
                                    {recentActivity && recentActivity.length > 0 ? (
                                        recentActivity.map((activity, idx) => {
                                            const IconComponent = getActivityIcon(activity.type)
                                            return (
                                                <div key={idx} className="p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                                                    <div className="flex items-start gap-3">
                                                        <div className={`p-2 rounded-lg ${
                                                            activity.type === 'quiz_created' 
                                                                ? 'bg-blue-100 dark:bg-blue-900/30' 
                                                                : activity.type === 'session'
                                                                    ? 'bg-green-100 dark:bg-green-900/30'
                                                                    : 'bg-purple-100 dark:bg-purple-900/30'
                                                        }`}>
                                                            <IconComponent className={`w-4 h-4 ${
                                                                activity.type === 'quiz_created'
                                                                    ? 'text-blue-600 dark:text-blue-400'
                                                                    : activity.type === 'session'
                                                                        ? 'text-green-600 dark:text-green-400'
                                                                        : 'text-purple-600 dark:text-purple-400'
                                                            }`} />
                                                        </div>
                                                        <div className="flex-1 min-w-0">
                                                            <p className="text-sm text-gray-900 dark:text-white">{activity.message}</p>
                                                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 flex items-center gap-1">
                                                                <Clock className="w-3 h-3" />
                                                                {activity.time}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>
                                            )
                                        })
                                    ) : (
                                        <div className="p-6 text-center">
                                            <Activity className="w-10 h-10 text-gray-300 dark:text-gray-600 mx-auto mb-2" />
                                            <p className="text-sm text-gray-500 dark:text-gray-400">No activity yet</p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Pro Tips */}
                            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
                                <div className="flex items-start gap-3 mb-4">
                                    <div className="p-2 bg-white/20 rounded-lg flex-shrink-0">
                                        <Sparkles className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold">Pro Tip</h4>
                                        <p className="text-sm text-white/90 mt-1">
                                            Use live sessions for real-time engagement! Students join with a code and compete on the leaderboard.
                                        </p>
                                    </div>
                                </div>
                                <Link
                                    href="/teacher/sessions"
                                    className="inline-flex items-center gap-2 text-sm font-medium text-white hover:underline"
                                >
                                    Learn more
                                    <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    )
}
