import React, { useRef } from 'react'
import { Head, Link } from '@inertiajs/react'
import AppLayout from '@/Layouts/AppLayout'
import { Settings, User, Bell, Lock, Palette, Mail, Save } from 'lucide-react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

export default function TeacherSettings() {
  const containerRef = useRef(null)
  const headerRef = useRef(null)

  useGSAP(() => {
    gsap.from(headerRef.current, {
      y: -30,
      opacity: 0,
      duration: 0.6,
      ease: 'power3.out'
    })
  }, { scope: containerRef })

  const settingsSections = [
    {
      title: 'Profile Settings',
      icon: User,
      description: 'Update your personal information and avatar',
      color: 'from-blue-500 to-indigo-500'
    },
    {
      title: 'Notifications',
      icon: Bell,
      description: 'Configure how you receive notifications',
      color: 'from-amber-500 to-orange-500'
    },
    {
      title: 'Security',
      icon: Lock,
      description: 'Manage password and security settings',
      color: 'from-red-500 to-pink-500'
    },
    {
      title: 'Appearance',
      icon: Palette,
      description: 'Customize the look and feel',
      color: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Email Preferences',
      icon: Mail,
      description: 'Manage email subscriptions',
      color: 'from-green-500 to-emerald-500'
    }
  ]

  return (
    <AppLayout>
      <Head title="Settings" />

      <div ref={containerRef} className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div ref={headerRef} className="mb-8">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-700 to-gray-900 dark:from-gray-200 dark:to-white bg-clip-text text-transparent">
              Settings
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Manage your account preferences
            </p>
          </div>

          <div className="space-y-4">
            {settingsSections.map((section, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <div className={`p-3 bg-gradient-to-br ${section.color} rounded-lg`}>
                    <section.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {section.title}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {section.description}
                    </p>
                  </div>
                  <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            ))}
          </div>

          {/* Back link */}
          <div className="mt-8">
            <Link
              href="/teacher/dashboard"
              className="text-sm text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
            >
              ← Back to Dashboard
            </Link>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
