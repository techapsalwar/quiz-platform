import React, { useState, useEffect } from 'react'
import { Head, router, usePage } from '@inertiajs/react'
import { Mail, CheckCircle, AlertCircle, Copy } from 'lucide-react'

export default function SchoolVerify({ registration, verificationInstructions }) {
  const { flash } = usePage().props
  const [copied, setCopied] = useState(false)
  const [isChecking, setIsChecking] = useState(false)

  // Auto-check verification every 10 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      if (registration.verification_status === 'pending') {
        setIsChecking(true)
        router.reload({ only: ['registration'] })
      }
    }, 10000)

    return () => clearInterval(interval)
  }, [registration.verification_status])

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const renderEmailVerification = () => (
    <div className="space-y-6">
      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
        <div className="flex items-center gap-4 mb-4">
          <Mail className="w-8 h-8 text-blue-600 dark:text-blue-400" />
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white">Check Your Email</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {verificationInstructions.description}
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded p-4 space-y-4">
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Email sent to:</p>
            <p className="font-mono text-sm bg-gray-100 dark:bg-gray-700 p-3 rounded text-gray-900 dark:text-white break-all">
              {registration.official_email || registration.admin_email}
            </p>
          </div>

          <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
              <strong>Didn't receive the email?</strong>
            </p>
            <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2 list-disc list-inside">
              <li>Check your spam or junk folder</li>
              <li>Verify the email address is correct</li>
              <li>Wait 1-5 minutes for the email to arrive</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4 flex gap-3">
        <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
        <div className="text-sm text-amber-900 dark:text-amber-100">
          The verification link will expire in 24 hours. Please click it before then.
        </div>
      </div>
    </div>
  )

  const renderDomainVerification = () => (
    <div className="space-y-6">
      <div className="bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-lg p-6">
        <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Add DNS TXT Record</h3>

        <div className="space-y-4">
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
              1. Go to your domain's DNS management panel
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-500">
              This is typically found in your domain registrar's control panel (GoDaddy, Namecheap, etc.)
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
              2. Add a new TXT record with these values:
            </p>
            <div className="bg-white dark:bg-gray-800 rounded p-4 space-y-3">
              <div>
                <label className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">
                  Name/Host
                </label>
                <p className="font-mono text-sm bg-gray-100 dark:bg-gray-700 p-3 rounded text-gray-900 dark:text-white">
                  {registration.email_domain}
                </p>
              </div>
              <div>
                <label className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400 block mb-1">
                  Value
                </label>
                <div className="flex gap-2">
                  <code className="flex-1 font-mono text-sm bg-gray-100 dark:bg-gray-700 p-3 rounded text-gray-900 dark:text-white break-all">
                    {verificationInstructions.record}
                  </code>
                  <button
                    onClick={() => copyToClipboard(verificationInstructions.record)}
                    className="px-3 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded transition-colors flex items-center gap-2"
                  >
                    <Copy className="w-4 h-4" />
                    {copied ? 'Copied!' : 'Copy'}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              3. Save the record and wait 5-10 minutes for DNS propagation
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
              We'll automatically verify once the record is found
            </p>
          </div>
        </div>
      </div>

      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 flex gap-3">
        <AlertCircle className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
        <div className="text-sm text-blue-900 dark:text-blue-100">
          DNS changes can take up to 15 minutes to propagate worldwide. If verification fails, try again in a few minutes.
        </div>
      </div>
    </div>
  )

  const renderDocumentVerification = () => (
    <div className="space-y-6">
      <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-6">
        <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Upload School Documentation</h3>

        <div className="space-y-4">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Please upload one of the following documents to verify your school:
          </p>

          <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
            <li className="flex items-start gap-2">
              <span className="text-green-600 dark:text-green-400 mt-1">✓</span>
              <span>School Registration Certificate</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 dark:text-green-400 mt-1">✓</span>
              <span>Government School ID or Accreditation Letter</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 dark:text-green-400 mt-1">✓</span>
              <span>Official School Letterhead with Address</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 dark:text-green-400 mt-1">✓</span>
              <span>Recent Utility Bill in School Name</span>
            </li>
          </ul>

          <div className="border-t border-gray-200 dark:border-gray-700 pt-4 mt-4">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
              <strong>Next steps:</strong>
            </p>
            <ol className="space-y-2 text-sm text-gray-600 dark:text-gray-400 list-decimal list-inside">
              <li>Prepare your school document</li>
              <li>Our team will review within 24-48 hours</li>
              <li>You'll receive a confirmation email</li>
            </ol>
          </div>
        </div>
      </div>

      <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4 flex gap-3">
        <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
        <div className="text-sm text-amber-900 dark:text-amber-100">
          Manual verification typically completes within 24-48 hours during business days.
        </div>
      </div>
    </div>
  )

  return (
    <>
      <Head title="Verify Your School" />

      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
        <div className="w-full max-w-2xl">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              {registration.school_name}
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              School Registration - {verificationInstructions.type === 'email' ? 'Email Verification' : verificationInstructions.type === 'domain' ? 'Domain Verification' : 'Document Verification'}
            </p>
          </div>

          {/* Status Cards */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
              <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">School Name</p>
              <p className="font-semibold text-gray-900 dark:text-white truncate">
                {registration.school_name}
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
              <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Status</p>
              <div className="flex items-center gap-2">
                {registration.verification_status === 'verified' ? (
                  <>
                    <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                    <span className="font-semibold text-green-600 dark:text-green-400">Verified</span>
                  </>
                ) : (
                  <>
                    <div className="w-5 h-5 rounded-full border-2 border-amber-600 border-t-transparent animate-spin" />
                    <span className="font-semibold text-amber-600 dark:text-amber-400">Pending</span>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8">
            {flash?.success && (
              <div className="mb-6 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4 flex gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-green-900 dark:text-green-100">
                  {flash.success}
                </div>
              </div>
            )}

            {verificationInstructions.type === 'email' && renderEmailVerification()}
            {verificationInstructions.type === 'domain' && renderDomainVerification()}
            {verificationInstructions.type === 'document' && renderDocumentVerification()}
          </div>

          {/* Next Steps */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">What Happens Next?</h3>
            <ol className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
              <li className="flex gap-3">
                <span className="font-semibold text-gray-900 dark:text-white flex-shrink-0">1.</span>
                <span>Complete the {verificationInstructions.type} verification process</span>
              </li>
              <li className="flex gap-3">
                <span className="font-semibold text-gray-900 dark:text-white flex-shrink-0">2.</span>
                <span>Once verified, you'll be able to set up your school</span>
              </li>
              <li className="flex gap-3">
                <span className="font-semibold text-gray-900 dark:text-white flex-shrink-0">3.</span>
                <span>Invite teachers and students to join</span>
              </li>
              <li className="flex gap-3">
                <span className="font-semibold text-gray-900 dark:text-white flex-shrink-0">4.</span>
                <span>Start creating quizzes and assignments</span>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </>
  )
}
