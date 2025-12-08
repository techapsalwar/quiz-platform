<?php

namespace App\Services;

use App\Models\SchoolRegistration;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;

class SchoolVerificationService
{
    public function __construct() {}

    /**
     * Send email verification to school admin.
     */
    public function sendEmailVerification(SchoolRegistration $registration): void
    {
        $token = Str::random(64);

        // Store token in cache (expires in 24 hours)
        Cache::put(
            "school_verify_email_{$registration->id}_{$token}",
            true,
            now()->addHours(24)
        );

        // Send email with verification link
        $verificationUrl = route('school.verify-email', [
            'registration' => $registration->id,
            'token' => $token,
        ]);

        Mail::send('emails.school-verification', [
            'school_name' => $registration->school_name,
            'admin_name' => $registration->admin_name,
            'verification_url' => $verificationUrl,
            'expires_at' => now()->addHours(24)->format('F d, Y H:i A'),
        ], function ($message) use ($registration) {
            $message->to($registration->official_email ?: $registration->admin_email)
                ->subject('Verify Your School - Nexus Quiz');
        });

        Log::info('School verification email sent', [
            'registration_id' => $registration->id,
            'email' => $registration->official_email ?: $registration->admin_email,
        ]);
    }

    /**
     * Verify email token.
     */
    public function verifyEmail(SchoolRegistration $registration, string $token): bool
    {
        $cacheKey = "school_verify_email_{$registration->id}_{$token}";

        if (! Cache::has($cacheKey)) {
            return false;
        }

        Cache::forget($cacheKey);

        return true;
    }

    /**
     * Initiate domain verification.
     */
    public function initiateDomainVerification(SchoolRegistration $registration): void
    {
        $token = Str::random(16);

        // Store in registration
        $registration->update([
            'domain_verification_token' => $token,
            'domain_verification_attempted_at' => now(),
        ]);

        Log::info('Domain verification initiated', [
            'registration_id' => $registration->id,
            'domain' => $registration->email_domain,
            'token' => $token,
        ]);
    }

    /**
     * Verify domain ownership via TXT record.
     */
    public function verifyDomain(SchoolRegistration $registration): bool
    {
        if (! $registration->domain_verification_token) {
            return false;
        }

        $expectedRecord = "nexusquiz-verify={$registration->domain_verification_token}";
        $domain = $registration->email_domain;

        try {
            // Get MX records to find authoritative nameserver
            $dnsRecords = dns_get_record($domain, DNS_TXT);

            if (! $dnsRecords) {
                Log::warning('No DNS records found for domain', ['domain' => $domain]);

                return false;
            }

            // Look for our verification record
            foreach ($dnsRecords as $record) {
                if (isset($record['txt']) && strpos($record['txt'], $expectedRecord) !== false) {
                    Log::info('Domain verification successful', [
                        'registration_id' => $registration->id,
                        'domain' => $domain,
                    ]);

                    return true;
                }
            }

            Log::warning('Domain verification record not found', [
                'domain' => $domain,
                'expected_record' => $expectedRecord,
            ]);

            return false;
        } catch (\Exception $e) {
            Log::error('Domain verification error', [
                'domain' => $domain,
                'error' => $e->getMessage(),
            ]);

            return false;
        }
    }

    /**
     * Check domain verification status.
     */
    public function checkDomainVerificationStatus(SchoolRegistration $registration): array
    {
        $isVerified = $this->verifyDomain($registration);

        return [
            'verified' => $isVerified,
            'domain' => $registration->email_domain,
            'record' => "nexusquiz-verify={$registration->domain_verification_token}",
            'last_checked' => now(),
        ];
    }

    /**
     * Send document verification email to admin.
     */
    public function sendDocumentVerificationRequest(SchoolRegistration $registration): void
    {
        Mail::send('emails.school-document-request', [
            'school_name' => $registration->school_name,
            'admin_name' => $registration->admin_name,
            'documentation_url' => route('school.upload-document', [
                'registration' => $registration->id,
            ]),
        ], function ($message) use ($registration) {
            $message->to($registration->admin_email)
                ->subject('Upload School Documentation - Nexus Quiz');
        });

        Log::info('Document verification request sent', [
            'registration_id' => $registration->id,
        ]);
    }

    /**
     * Mark verification as complete.
     */
    public function completeVerification(SchoolRegistration $registration, string $method, ?string $reason = null): bool
    {
        $registration->markAsVerified($reason ?: "{$method} verification completed");

        Log::info('School verification completed', [
            'registration_id' => $registration->id,
            'method' => $method,
            'reason' => $reason,
        ]);

        return true;
    }

    /**
     * Send welcome email after verification.
     */
    public function sendWelcomeEmail(SchoolRegistration $registration): void
    {
        Mail::send('emails.school-welcome', [
            'school_name' => $registration->school_name,
            'admin_name' => $registration->admin_name,
            'teacher_invite_link' => $registration->getTeacherJoinLink(),
            'student_invite_link' => $registration->getStudentJoinLink(),
            'dashboard_url' => route('dashboard'),
        ], function ($message) use ($registration) {
            $message->to($registration->admin_email)
                ->subject('Welcome to Nexus Quiz! Your School is Verified');
        });

        Log::info('Welcome email sent', [
            'registration_id' => $registration->id,
        ]);
    }

    /**
     * Auto-verify school with domain if it matches admin email domain.
     */
    public function autoVerifyIfDomainMatches(SchoolRegistration $registration): bool
    {
        $adminEmailDomain = Str::afterLast($registration->admin_email, '@');
        $schoolDomain = $registration->email_domain;

        if ($adminEmailDomain === $schoolDomain) {
            Log::info('School auto-verified - domain matches admin email', [
                'registration_id' => $registration->id,
                'domain' => $schoolDomain,
            ]);

            $this->completeVerification($registration, 'auto', 'Domain matched admin email domain');

            return true;
        }

        return false;
    }
}
