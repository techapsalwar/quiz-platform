<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\Organization;
use App\Models\SchoolRegistration;
use App\Models\User;
use App\Services\SchoolVerificationService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class SchoolOnboardingController extends Controller
{
    protected SchoolVerificationService $verificationService;

    public function __construct(SchoolVerificationService $verificationService)
    {
        $this->verificationService = $verificationService;
    }

    /**
     * Show the school registration form.
     */
    public function show(): Response
    {
        return Inertia::render('Auth/SchoolRegister');
    }

    /**
     * Handle school registration.
     */
    public function store()
    {
        $validated = request()->validate([
            // Admin Account
            'admin_name' => ['required', 'string', 'max:255'],
            'admin_email' => ['required', 'email', 'unique:school_registrations,admin_email'],
            'password' => ['required', 'string', 'min:8', 'confirmed'],

            // School Information
            'school_name' => ['required', 'string', 'max:255'],
            'school_type' => ['required', 'in:elementary,middle,high_school,college,other'],
            'email_domain' => ['required', 'string', 'regex:/^[a-zA-Z0-9.-]+$/', 'unique:school_registrations,email_domain'],
            'country' => ['required', 'string'],
            'state' => ['required', 'string'],
            'student_count' => ['required', 'string'],
            'teacher_count' => ['required', 'string'],

            // Verification
            'verification_method' => ['required', 'in:email,domain,document'],
            'official_email' => ['nullable', 'email'],

            // Setup
            'subscription_plan' => ['required', 'in:free,pro,enterprise'],
            'academic_year' => ['required', 'integer', 'min:2020', 'max:2050'],
            'teacher_join_method' => ['required', 'in:domain,invite_link,approval'],
            'student_join_method' => ['required', 'in:invitation,code,approval'],
        ]);

        try {
            // Create admin user
            $adminUser = User::create([
                'name' => $validated['admin_name'],
                'email' => $validated['admin_email'],
                'password' => Hash::make($validated['password']),
                'role' => 'school_admin',
            ]);

            // Create organization
            $organization = Organization::create([
                'name' => $validated['school_name'],
                'domain' => $validated['email_domain'],
                'type' => 'school',
                'subscription_plan' => $validated['subscription_plan'],
                'logo' => null,
            ]);

            // Update admin user with organization
            $adminUser->update(['organization_id' => $organization->id]);

            // Create school registration record
            $registration = SchoolRegistration::create([
                ...$validated,
                'admin_user_id' => $adminUser->id,
                'organization_id' => $organization->id,
                'verification_status' => 'pending',
                'status' => 'pending_verification',
            ]);

            // Generate invite codes
            $registration->generateInviteCodes();

            // Trigger verification based on method
            $this->initiateVerification($registration, $validated['verification_method']);

            // Log the action
            Log::info('School registration initiated', [
                'registration_id' => $registration->id,
                'school_name' => $validated['school_name'],
                'admin_email' => $validated['admin_email'],
                'verification_method' => $validated['verification_method'],
            ]);

            // Authenticate the user
            Auth::login($adminUser);

            return redirect()->route('school.onboarding.verify', [
                'registration' => $registration->id,
            ])->with('success', 'School registration initiated. Please verify your school.');
        } catch (\Exception $e) {
            Log::error('School registration failed', [
                'error' => $e->getMessage(),
                'email' => $validated['admin_email'] ?? null,
            ]);

            return back()->with('error', 'Failed to create school registration. Please try again.');
        }
    }

    /**
     * Show the verification page during onboarding.
     */
    public function showVerification(SchoolRegistration $registration): Response
    {
        // Ensure user owns this registration
        if ($registration->admin_user_id !== Auth::id()) {
            abort(403, 'Unauthorized');
        }

        return Inertia::render('Auth/SchoolVerify', [
            'registration' => [
                'id' => $registration->id,
                'school_name' => $registration->school_name,
                'email_domain' => $registration->email_domain,
                'verification_method' => $registration->verification_method,
                'verification_status' => $registration->verification_status,
                'official_email' => $registration->official_email,
                'teacher_join_method' => $registration->teacher_join_method,
                'teacher_invite_code' => $registration->teacher_invite_code,
                'student_invite_code' => $registration->student_invite_code,
            ],
            'verificationInstructions' => $this->getVerificationInstructions($registration),
        ]);
    }

    /**
     * Verify the school via email token.
     */
    public function verifyEmail(SchoolRegistration $registration, string $token): RedirectResponse
    {
        if ($registration->verification_method !== 'email') {
            return back()->with('error', 'Invalid verification method.');
        }

        if ($this->verificationService->verifyEmail($registration, $token)) {
            $registration->markAsVerified('Email verified successfully');

            return redirect()->route('school.onboarding.setup', [
                'registration' => $registration->id,
            ])->with('success', 'School verified successfully!');
        }

        return back()->with('error', 'Invalid or expired verification token.');
    }

    /**
     * Show the setup completion page.
     */
    public function showSetup(SchoolRegistration $registration): Response
    {
        if ($registration->admin_user_id !== Auth::id()) {
            abort(403, 'Unauthorized');
        }

        if (! $registration->isVerified()) {
            return redirect()->route('school.onboarding.verify', [
                'registration' => $registration->id,
            ])->with('warning', 'Please verify your school first.');
        }

        return Inertia::render('Auth/SchoolSetup', [
            'registration' => [
                'id' => $registration->id,
                'school_name' => $registration->school_name,
                'teacher_invite_code' => $registration->teacher_invite_code,
                'student_invite_code' => $registration->student_invite_code,
                'teacher_join_link' => $registration->getTeacherJoinLink(),
                'student_join_link' => $registration->getStudentJoinLink(),
            ],
            'setupSteps' => [
                ['id' => 1, 'title' => 'Invite Teachers', 'description' => 'Share teacher join link with your staff', 'completed' => false],
                ['id' => 2, 'title' => 'Add Classes', 'description' => 'Create class sections and groups', 'completed' => false],
                ['id' => 3, 'title' => 'Enroll Students', 'description' => 'Add students to classes', 'completed' => false],
                ['id' => 4, 'title' => 'Create First Quiz', 'description' => 'Create a sample quiz to get started', 'completed' => false],
            ],
        ]);
    }

    /**
     * Complete the onboarding.
     */
    public function complete(SchoolRegistration $registration): RedirectResponse
    {
        if ($registration->admin_user_id !== Auth::id()) {
            abort(403, 'Unauthorized');
        }

        $registration->update([
            'status' => 'active',
            'activation_date' => now(),
        ]);

        Log::info('School onboarding completed', [
            'registration_id' => $registration->id,
            'organization_id' => $registration->organization_id,
        ]);

        return redirect()->route('school.dashboard')->with('success', 'Welcome to Nexus Quiz! Your school is all set up.');
    }

    /**
     * Get verification instructions based on verification method.
     */
    private function getVerificationInstructions(SchoolRegistration $registration): array
    {
        return match ($registration->verification_method) {
            'email' => [
                'type' => 'email',
                'title' => 'Email Verification',
                'description' => 'We\'ve sent a verification link to '.$registration->official_email,
                'action' => 'Check your email and click the verification link',
                'wait_time' => 'This usually takes 1-5 minutes',
            ],
            'domain' => [
                'type' => 'domain',
                'title' => 'Domain TXT Record',
                'description' => 'Add a TXT record to your domain DNS',
                'record' => 'nexusquiz-verify='.Str::random(16),
                'action' => 'Add the record above and we\'ll verify within 5-10 minutes',
            ],
            'document' => [
                'type' => 'document',
                'title' => 'Document Verification',
                'description' => 'Upload school registration document for manual review',
                'action' => 'Our team will review within 24-48 hours',
            ],
            default => [],
        };
    }

    /**
     * Initiate verification based on method.
     */
    private function initiateVerification(SchoolRegistration $registration, string $method): void
    {
        match ($method) {
            'email' => $this->verificationService->sendEmailVerification($registration),
            'domain' => $this->verificationService->initiateDomainVerification($registration),
            'document' => Log::info('Document verification initiated for registration', ['id' => $registration->id]),
            default => null,
        };
    }
}
