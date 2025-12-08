import React, { useState, useRef } from 'react'
import { Head, Link, router } from '@inertiajs/react'
import AppLayout from '@/Layouts/AppLayout'
import { Users, BookOpen, TrendingUp, Award, Plus, Upload, FileDown, MessageSquare, Settings, Activity, BarChart3, Calendar, Clock, ArrowUp, ArrowDown, Sparkles, ChevronRight } from 'lucide-react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

export default function SchoolDashboard({ 
  school, 
  stats, 
  teachers, 
  recentActivity,
  performanceData 
}) {
  const [viewMode, setViewMode] = useState('week')
  const containerRef = useRef(null)
  const headerRef = useRef(null)
  const cardsRef = useRef([])
  const tableRef = useRef(null)
  const sidebarRef = useRef(null)

  // GSAP Animations on mount
  useGSAP(() => {
    const tl = gsap.timeline()
    
    tl.from(headerRef.current, {
      y: -50,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out'
    })
    .from(cardsRef.current, {
      scale: 0.8,
      opacity: 0,
      y: 50,
      duration: 0.6,
      stagger: 0.1,
      ease: 'back.out(1.2)'
    }, '-=0.4')
    .from(tableRef.current, {
      x: -50,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out'
    }, '-=0.3')
    .from(sidebarRef.current, {
      x: 50,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out'
    }, '-=0.6')
  }, { scope: containerRef })

  const addCardToRefs = (el) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el)
    }
  }

  const handleCardHover = (e, isEntering) => {
    gsap.to(e.currentTarget, {
      scale: isEntering ? 1.05 : 1,
      y: isEntering ? -5 : 0,
      boxShadow: isEntering 
        ? '0 20px 25px -5px rgba(139, 92, 246, 0.2), 0 10px 10px -5px rgba(139, 92, 246, 0.1)' 
        : '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
      duration: 0.3,
      ease: 'power2.out'
    })
  }

  const metricCards = [
    {
      title: 'Total Teachers',
      value: stats.total_teachers,
      change: stats.new_teachers_this_month,
      changeText: 'new this month',
      icon: Users,
      color: 'blue',
      href: '/school/teachers',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Total Students',
      value: stats.total_students,
      change: stats.active_students_percentage,
      changeText: '% active',
      icon: BookOpen,
      color: 'purple',
      href: '/school/students',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Quizzes This Week',
      value: stats.quizzes_this_week,
      change: stats.live_sessions_count,
      changeText: 'live sessions',
      icon: TrendingUp,
      color: 'green',
      href: '/school/quizzes/activity',
      gradient: 'from-green-500 to-emerald-500'
    },
    {
      title: 'Avg. Quiz Score',
      value: `${stats.avg_quiz_score}%`,
      change: stats.score_trend,
      changeText: 'vs last week',
      icon: Award,
      color: 'amber',
      href: '/school/analytics/performance',
      gradient: 'from-amber-500 to-orange-500',
      showTrend: true
    }
  ]

  return (
    <AppLayout>
      <Head title={`${school.name} - Dashboard`} />

      <div ref={containerRef} className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
        {/* Animated Header Section */}
        <div ref={headerRef} className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                {school.logo ? (
                  <div className="relative">
                    <img 
                      src={school.logo} 
                      alt={school.name}
                      className="h-16 w-16 rounded-xl object-cover shadow-md"
                    />
                    <div className="absolute -top-1 -right-1 h-4 w-4 bg-green-500 rounded-full border-2 border-white dark:border-gray-800 animate-pulse"></div>
                  </div>
                ) : (
                  <div className="h-16 w-16 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-md">
                    <span className="text-2xl font-bold text-white">{school.name.charAt(0)}</span>
                  </div>
                )}
                <div>
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
                    {school.name}
                  </h1>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      Academic Year: {school.academic_year}
                    </span>
                    <span className="text-sm text-green-600 dark:text-green-400 flex items-center gap-1">
                      <Activity className="w-4 h-4" />
                      Active
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <button className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-lg flex items-center gap-2 transition-all shadow-md hover:shadow-lg">
                  <MessageSquare className="w-4 h-4" />
                  <span className="hidden sm:inline">Announcement</span>
                </button>
                <Link
                  href="/school/settings"
                  className="px-4 py-2 bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-900 dark:text-white rounded-lg flex items-center gap-2 transition-all shadow-md hover:shadow-lg"
                >
                  <Settings className="w-4 h-4" />
                  <span className="hidden sm:inline">Settings</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Animated Metric Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {metricCards.map((card, index) => (
              <div
                key={index}
                ref={addCardToRefs}
                onClick={() => router.visit(card.href)}
                onMouseEnter={(e) => handleCardHover(e, true)}
                onMouseLeave={(e) => handleCardHover(e, false)}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg cursor-pointer overflow-hidden relative group"
              >
                {/* Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                
                <div className="p-6 relative">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 bg-gradient-to-br ${card.gradient} rounded-lg shadow-md transform group-hover:scale-110 transition-transform duration-300`}>
                      <card.icon className="w-6 h-6 text-white" />
                    </div>
                    <Sparkles className="w-5 h-5 text-gray-300 dark:text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  
                  <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                    {card.title}
                  </h3>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    {card.value}
                  </p>
                  
                  {card.change !== undefined && (
                    <div className="flex items-center gap-1">
                      {card.showTrend && (
                        card.change > 0 ? (
                          <ArrowUp className="w-4 h-4 text-green-600 dark:text-green-400" />
                        ) : card.change < 0 ? (
                          <ArrowDown className="w-4 h-4 text-red-600 dark:text-red-400" />
                        ) : null
                      )}
                      <span className={`text-sm font-medium ${
                        card.showTrend 
                          ? card.change > 0 
                            ? 'text-green-600 dark:text-green-400' 
                            : card.change < 0 
                            ? 'text-red-600 dark:text-red-400' 
                            : 'text-gray-600 dark:text-gray-400'
                          : 'text-gray-600 dark:text-gray-400'
                      }`}>
                        {card.showTrend && card.change > 0 ? '+' : ''}{card.change} {card.changeText}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div ref={tableRef} className="lg:col-span-2 space-y-6">
              {/* Teacher Management Section */}
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
                <div className="p-6 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg">
                        <Users className="w-5 h-5 text-white" />
                      </div>
                      <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                        Teacher Management
                      </h2>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setViewMode('week')}
                        className={`px-3 py-1.5 text-sm rounded-lg transition-all ${
                          viewMode === 'week' 
                            ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md' 
                            : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600'
                        }`}
                      >
                        Last Week
                      </button>
                      <button
                        onClick={() => setViewMode('average')}
                        className={`px-3 py-1.5 text-sm rounded-lg transition-all ${
                          viewMode === 'average' 
                            ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md' 
                            : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600'
                        }`}
                      >
                        Average
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <Link
                      href="/school/teachers/create"
                      className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-lg flex items-center gap-2 transition-all shadow-md hover:shadow-lg"
                    >
                      <Plus className="w-4 h-4" />
                      Add Teacher
                    </Link>
                    <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg flex items-center gap-2 transition-all shadow-md hover:shadow-lg">
                      <Upload className="w-4 h-4" />
                      Bulk Import
                    </button>
                    <button className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg flex items-center gap-2 transition-all shadow-md hover:shadow-lg">
                      <FileDown className="w-4 h-4" />
                      Export
                    </button>
                  </div>
                </div>

                {/* Teacher Table */}
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50 dark:bg-gray-700/50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">
                          Teacher
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">
                          Subject
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">
                          Students
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">
                          Quizzes
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-3 text-right text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                      {teachers && teachers.length > 0 ? (
                        teachers.map((teacher, index) => (
                          <tr 
                            key={teacher.id} 
                            className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                            style={{ animationDelay: `${index * 0.05}s` }}
                          >
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center gap-3">
                                <div className="h-10 w-10 flex-shrink-0">
                                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center shadow-md">
                                    <span className="text-white font-semibold text-sm">
                                      {teacher.name.charAt(0)}
                                    </span>
                                  </div>
                                </div>
                                <div>
                                  <div className="text-sm font-medium text-gray-900 dark:text-white">
                                    {teacher.name}
                                  </div>
                                  <div className="text-sm text-gray-500 dark:text-gray-400">
                                    {teacher.email}
                                  </div>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className="px-2.5 py-1 text-sm bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-full">
                                {teacher.subject || 'N/A'}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm font-medium text-gray-900 dark:text-white">
                                {teacher.students_count || 0}
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm font-medium text-gray-900 dark:text-white">
                                {viewMode === 'week' ? teacher.quizzes_last_week : teacher.avg_quizzes_per_week || 0}
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className="px-2.5 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                                {teacher.status || 'Active'}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                              <Link
                                href={`/school/teachers/${teacher.id}`}
                                className="text-purple-600 hover:text-purple-900 dark:text-purple-400 dark:hover:text-purple-300 font-medium flex items-center justify-end gap-1"
                              >
                                View
                                <ChevronRight className="w-4 h-4" />
                              </Link>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="6" className="px-6 py-12 text-center">
                            <div className="flex flex-col items-center gap-3">
                              <div className="p-4 bg-purple-100 dark:bg-purple-900/30 rounded-full">
                                <Users className="w-12 h-12 text-purple-600 dark:text-purple-400" />
                              </div>
                              <p className="text-gray-500 dark:text-gray-400 font-medium">No teachers added yet</p>
                              <Link
                                href="/school/teachers/create"
                                className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-lg flex items-center gap-2 transition-all shadow-md"
                              >
                                <Plus className="w-4 h-4" />
                                Add Your First Teacher
                              </Link>
                            </div>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                {teachers && teachers.length > 5 && (
                  <div className="p-4 bg-gray-50 dark:bg-gray-700/50 border-t border-gray-200 dark:border-gray-700 text-center">
                    <Link
                      href="/school/teachers"
                      className="text-purple-600 hover:text-purple-700 dark:text-purple-400 font-medium inline-flex items-center gap-1"
                    >
                      View All Teachers
                      <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                )}
              </div>

              {/* Recent Activity */}
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-lg">
                    <Clock className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                    Recent Activity
                  </h2>
                </div>
                
                <div className="space-y-4">
                  {recentActivity && recentActivity.length > 0 ? (
                    recentActivity.map((activity, index) => (
                      <div key={index} className="flex items-start gap-4 pb-4 border-b border-gray-200 dark:border-gray-700 last:border-b-0 last:pb-0">
                        <div className={`p-2 rounded-lg ${
                          activity.type === 'quiz' ? 'bg-blue-100 dark:bg-blue-900/30' :
                          activity.type === 'teacher' ? 'bg-purple-100 dark:bg-purple-900/30' :
                          'bg-green-100 dark:bg-green-900/30'
                        }`}>
                          {activity.type === 'quiz' ? <BookOpen className="w-5 h-5 text-blue-600 dark:text-blue-400" /> : 
                           activity.type === 'teacher' ? <Users className="w-5 h-5 text-purple-600 dark:text-purple-400" /> :
                           <Activity className="w-5 h-5 text-green-600 dark:text-green-400" />}
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900 dark:text-white">
                            {activity.message}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                            {activity.time}
                          </p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-500 dark:text-gray-400 text-center py-8">
                      No recent activity
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div ref={sidebarRef} className="space-y-6">
              {/* Quick Actions */}
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                    Quick Actions
                  </h3>
                </div>
                <div className="space-y-2">
                  <Link
                    href="/school/teachers/create"
                    className="w-full px-4 py-3 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 hover:from-purple-100 hover:to-pink-100 dark:hover:from-purple-900/30 dark:hover:to-pink-900/30 text-purple-700 dark:text-purple-300 rounded-lg flex items-center gap-3 transition-all shadow-sm hover:shadow-md"
                  >
                    <Plus className="w-5 h-5" />
                    <span className="font-medium">Add Teacher</span>
                  </Link>
                  <button className="w-full px-4 py-3 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 hover:from-blue-100 hover:to-cyan-100 dark:hover:from-blue-900/30 dark:hover:to-cyan-900/30 text-blue-700 dark:text-blue-300 rounded-lg flex items-center gap-3 transition-all shadow-sm hover:shadow-md">
                    <Upload className="w-5 h-5" />
                    <span className="font-medium">Bulk Import</span>
                  </button>
                  <button className="w-full px-4 py-3 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 hover:from-green-100 hover:to-emerald-100 dark:hover:from-green-900/30 dark:hover:to-emerald-900/30 text-green-700 dark:text-green-300 rounded-lg flex items-center gap-3 transition-all shadow-sm hover:shadow-md">
                    <BarChart3 className="w-5 h-5" />
                    <span className="font-medium">Generate Report</span>
                  </button>
                  <button className="w-full px-4 py-3 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 hover:from-amber-100 hover:to-orange-100 dark:hover:from-amber-900/30 dark:hover:to-orange-900/30 text-amber-700 dark:text-amber-300 rounded-lg flex items-center gap-3 transition-all shadow-sm hover:shadow-md">
                    <MessageSquare className="w-5 h-5" />
                    <span className="font-medium">Send Announcement</span>
                  </button>
                </div>
              </div>

              {/* Performance Summary */}
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-gradient-to-br from-green-600 to-emerald-600 rounded-lg">
                    <TrendingUp className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                    Performance
                  </h3>
                </div>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-600 dark:text-gray-400 font-medium">Quiz Completion</span>
                      <span className="font-bold text-gray-900 dark:text-white">
                        {performanceData?.completion_rate || 85}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 overflow-hidden">
                      <div 
                        className="bg-gradient-to-r from-green-500 to-emerald-500 h-2.5 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${performanceData?.completion_rate || 85}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-600 dark:text-gray-400 font-medium">Average Score</span>
                      <span className="font-bold text-gray-900 dark:text-white">
                        {stats.avg_quiz_score}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 overflow-hidden">
                      <div 
                        className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2.5 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${stats.avg_quiz_score}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-600 dark:text-gray-400 font-medium">Active Teachers</span>
                      <span className="font-bold text-gray-900 dark:text-white">
                        {performanceData?.active_teachers_percentage || 92}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 overflow-hidden">
                      <div 
                        className="bg-gradient-to-r from-purple-500 to-pink-500 h-2.5 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${performanceData?.active_teachers_percentage || 92}%` }}
                      />
                    </div>
                  </div>
                </div>

                <Link
                  href="/school/analytics"
                  className="mt-6 w-full px-4 py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-lg text-center font-medium flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-lg"
                >
                  <BarChart3 className="w-4 h-4" />
                  Detailed Analytics
                </Link>
              </div>

              {/* Notifications */}
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-gradient-to-br from-amber-600 to-orange-600 rounded-lg">
                    <MessageSquare className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                    Notifications
                  </h3>
                </div>
                <div className="space-y-3">
                  <div className="p-3 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                    <p className="text-sm font-medium text-blue-900 dark:text-blue-100">
                      3 teachers registered this week
                    </p>
                    <p className="text-xs text-blue-700 dark:text-blue-300 mt-1">
                      2 days ago
                    </p>
                  </div>
                  <div className="p-3 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-lg border border-amber-200 dark:border-amber-800">
                    <p className="text-sm font-medium text-amber-900 dark:text-amber-100">
                      Weekly performance report ready
                    </p>
                    <p className="text-xs text-amber-700 dark:text-amber-300 mt-1">
                      1 day ago
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
