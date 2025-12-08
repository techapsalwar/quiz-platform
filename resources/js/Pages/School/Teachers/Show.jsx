import React from 'react'
import { Head, Link } from '@inertiajs/react'
import AppLayout from '@/Layouts/AppLayout'
import { ArrowLeft, BookOpen, Mail, Calendar, Award, TrendingUp, Users, Activity } from 'lucide-react'
import { useGSAP } from '@gsap/react'
import { useRef } from 'react'
import gsap from 'gsap'

export default function ShowTeacher({ teacher }) {
  const containerRef = useRef(null)

  useGSAP(() => {
    const tl = gsap.timeline()
    
    tl.from('.teacher-header', {
      y: -30,
      opacity: 0,
      duration: 0.6,
      ease: 'power3.out'
    })
    .from('.teacher-stats', {
      scale: 0.9,
      opacity: 0,
      duration: 0.4,
      stagger: 0.1,
      ease: 'back.out(1.2)'
    }, '-=0.3')
    .from('.teacher-quizzes', {
      x: -30,
      opacity: 0,
      duration: 0.5,
      ease: 'power3.out'
    }, '-=0.2')
  }, { scope: containerRef })

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  }

  const stats = [
    { 
      label: 'Total Quizzes', 
      value: teacher.quizzes_count || 0, 
      icon: BookOpen,
      gradient: 'from-blue-500 to-cyan-500'
    },
    { 
      label: 'Total Questions', 
      value: teacher.total_questions || 0, 
      icon: Activity,
      gradient: 'from-purple-500 to-pink-500'
    },
    { 
      label: 'Active Students', 
      value: teacher.active_students || 0, 
      icon: Users,
      gradient: 'from-green-500 to-emerald-500'
    },
    { 
      label: 'Avg. Score', 
      value: `${teacher.average_score || 0}%`, 
      icon: Award,
      gradient: 'from-amber-500 to-orange-500'
    }
  ]

  return (
    <AppLayout>
      <Head title={`${teacher.name} - Teacher Profile`} />

      <div ref={containerRef} className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="teacher-header mb-8">
            <Link
              href="/school/dashboard"
              className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors mb-4"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Dashboard
            </Link>

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-6">
                  {/* Avatar */}
                  <div className="flex-shrink-0">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-3xl font-bold shadow-lg">
                      {teacher.name.charAt(0).toUpperCase()}
                    </div>
                  </div>

                  {/* Info */}
                  <div className="flex-grow">
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                      {teacher.name}
                    </h1>
                    
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                        <Mail className="w-4 h-4" />
                        <span>{teacher.email}</span>
                      </div>
                      
                      {teacher.subject && (
                        <div className="flex items-center gap-2">
                          <BookOpen className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                          <span className="px-3 py-1 bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/40 dark:to-pink-900/40 text-purple-700 dark:text-purple-300 rounded-full text-sm font-medium">
                            {teacher.subject}
                          </span>
                        </div>
                      )}
                      
                      <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm">
                        <Calendar className="w-4 h-4" />
                        <span>Joined {formatDate(teacher.created_at)}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <Link
                  href={`/school/teachers/${teacher.id}/edit`}
                  className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-lg font-medium transition-all shadow-md hover:shadow-lg"
                >
                  Edit Profile
                </Link>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div 
                  key={index} 
                  className="teacher-stats bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 hover:scale-105 transition-transform cursor-pointer"
                >
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${stat.gradient} flex items-center justify-center mb-4 shadow-md`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                </div>
              )
            })}
          </div>

          {/* Recent Quizzes */}
          <div className="teacher-quizzes bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
            <div className="p-6 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 border-b border-gray-200 dark:border-gray-700">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                Recent Quizzes
              </h2>
            </div>

            <div className="p-6">
              {teacher.recent_quizzes && teacher.recent_quizzes.length > 0 ? (
                <div className="space-y-4">
                  {teacher.recent_quizzes.map((quiz) => (
                    <Link
                      key={quiz.id}
                      href={`/quizzes/${quiz.id}`}
                      className="block p-4 bg-gray-50 dark:bg-gray-700/50 hover:bg-purple-50 dark:hover:bg-purple-900/20 rounded-lg transition-all border border-transparent hover:border-purple-300 dark:hover:border-purple-700"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-grow">
                          <h3 className="font-bold text-gray-900 dark:text-white mb-2">
                            {quiz.title}
                          </h3>
                          
                          {quiz.description && (
                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
                              {quiz.description}
                            </p>
                          )}
                          
                          <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                            <span className="flex items-center gap-1">
                              <Activity className="w-4 h-4" />
                              {quiz.questions_count || 0} questions
                            </span>
                            <span className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {formatDate(quiz.created_at)}
                            </span>
                          </div>
                        </div>

                        <div className="flex-shrink-0 ml-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                            quiz.status === 'published' 
                              ? 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300' 
                              : 'bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
                          }`}>
                            {quiz.status || 'Draft'}
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <BookOpen className="w-16 h-16 text-gray-400 dark:text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-600 dark:text-gray-400 text-lg mb-2">No quizzes yet</p>
                  <p className="text-gray-500 dark:text-gray-500 text-sm">
                    This teacher hasn't created any quizzes yet.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
