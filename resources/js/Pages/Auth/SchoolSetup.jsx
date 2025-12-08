import React, { useState } from 'react'
import { Head, router } from '@inertiajs/react'
import { CheckCircle, Copy, Share2, Mail, Users } from 'lucide-react'

export default function SchoolSetup({ registration, setupSteps }) {
  const [copied, setCopied] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text)
    setCopied(id)
    setTimeout(() => setCopied(null), 2000)
  }

  const handleComplete = () => {
    setIsSubmitting(true)
    router.post(route('school.onboarding.complete', { registration: registration.id }), {}, {
      onFinish: () => setIsSubmitting(false),
    })
  }

  return (
    <>
      <Head title="School Setup" />

      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
        {/* Header */}
        <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
          <div className="max-w-4xl mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Welcome to Nexus Quiz!
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              {registration.school_name} is verified and ready to go
            </p>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Invite Links */}
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Invite Teachers & Students</h2>

                {/* Teacher Invitation */}
                <div className="mb-8">
                  <div className="flex items-center gap-3 mb-4">
                    <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                    <h3 className="font-semibold text-gray-900 dark:text-white">Teachers</h3>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    Share this link with your teachers so they can join as instructors
                  </p>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      readOnly
                      value={registration.teacher_join_link}
                      className="flex-1 px-4 py-3 bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white text-sm"
                    />
                    <button
                      onClick={() => copyToClipboard(registration.teacher_join_link, 'teacher')}
                      className="px-4 py-3 bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-600 text-white rounded-lg transition-colors flex items-center gap-2"
                    >
                      <Copy className="w-4 h-4" />
                      {copied === 'teacher' ? 'Copied!' : 'Copy'}
                    </button>
                  </div>

                  <div className="mt-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <p className="text-xs text-blue-900 dark:text-blue-100">
                      Teacher Invite Code: <code className="font-mono font-semibold">{registration.teacher_invite_code}</code>
                    </p>
                  </div>
                </div>

                <div className="border-t border-gray-200 dark:border-gray-700 pt-8">
                  {/* Student Invitation */}
                  <div className="flex items-center gap-3 mb-4">
                    <Mail className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                    <h3 className="font-semibold text-gray-900 dark:text-white">Students</h3>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    Share this link with your students so they can join and participate in quizzes
                  </p>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      readOnly
                      value={registration.student_join_link}
                      className="flex-1 px-4 py-3 bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white text-sm"
                    />
                    <button
                      onClick={() => copyToClipboard(registration.student_join_link, 'student')}
                      className="px-4 py-3 bg-purple-600 hover:bg-purple-700 dark:bg-purple-700 dark:hover:bg-purple-600 text-white rounded-lg transition-colors flex items-center gap-2"
                    >
                      <Copy className="w-4 h-4" />
                      {copied === 'student' ? 'Copied!' : 'Copy'}
                    </button>
                  </div>

                  <div className="mt-3 p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                    <p className="text-xs text-purple-900 dark:text-purple-100">
                      Student Invite Code: <code className="font-mono font-semibold">{registration.student_invite_code}</code>
                    </p>
                  </div>
                </div>
              </div>

              {/* Setup Steps */}
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Getting Started</h2>

                <div className="space-y-4">
                  {setupSteps.map((step, index) => (
                    <div key={step.id} className="flex gap-4 pb-4 border-b border-gray-200 dark:border-gray-700 last:border-b-0 last:pb-0">
                      <div className="flex-shrink-0">
                        <div className="flex items-center justify-center h-10 w-10 rounded-full bg-gray-200 dark:bg-gray-700">
                          {step.completed ? (
                            <CheckCircle className="h-6 w-6 text-green-600 dark:text-green-400" />
                          ) : (
                            <span className="text-sm font-semibold text-gray-600 dark:text-gray-400">
                              {index + 1}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white">
                          {step.title}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Quick Stats */}
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-4">School Info</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-xs text-gray-600 dark:text-gray-400">School Name</p>
                    <p className="font-semibold text-gray-900 dark:text-white">
                      {registration.school_name}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Domain</p>
                    <p className="font-mono text-sm text-gray-900 dark:text-white bg-gray-100 dark:bg-gray-700 p-2 rounded">
                      {registration.school_name.toLowerCase().replace(/\s+/g, '')}@{registration.email_domain}
                    </p>
                  </div>
                </div>
              </div>

              {/* Helpful Links */}
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-900/10 rounded-lg shadow p-6 border border-blue-200 dark:border-blue-800">
                <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-4">Resources</h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <a href="#" className="text-blue-600 dark:text-blue-400 hover:underline">
                      Getting Started Guide
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-blue-600 dark:text-blue-400 hover:underline">
                      Create Your First Quiz
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-blue-600 dark:text-blue-400 hover:underline">
                      Help Center & FAQ
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-blue-600 dark:text-blue-400 hover:underline">
                      Contact Support
                    </a>
                  </li>
                </ul>
              </div>

              {/* Completion Button */}
              <button
                onClick={handleComplete}
                disabled={isSubmitting}
                className="w-full px-6 py-3 bg-green-600 hover:bg-green-700 dark:bg-green-700 dark:hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <CheckCircle className="w-5 h-5" />
                {isSubmitting ? 'Setting Up...' : 'Go to Dashboard'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
