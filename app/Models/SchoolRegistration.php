<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class SchoolRegistration extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'admin_name',
        'admin_email',
        'school_name',
        'school_type',
        'email_domain',
        'country',
        'state',
        'student_count',
        'teacher_count',
        'school_logo',
        'verification_method',
        'official_email',
        'verification_status',
        'verified_at',
        'verification_notes',
        'subscription_plan',
        'academic_year',
        'teacher_join_method',
        'student_join_method',
        'teacher_invite_code',
        'student_invite_code',
        'organization_id',
        'admin_user_id',
        'status',
        'activation_date',
    ];

    protected $casts = [
        'verified_at' => 'datetime',
        'activation_date' => 'datetime',
    ];

    /**
     * Get the organization associated with this registration.
     */
    public function organization()
    {
        return $this->belongsTo(Organization::class);
    }

    /**
     * Get the admin user who created this registration.
     */
    public function adminUser()
    {
        return $this->belongsTo(User::class, 'admin_user_id');
    }

    /**
     * Check if the school is verified.
     */
    public function isVerified(): bool
    {
        return $this->verification_status === 'verified';
    }

    /**
     * Check if the school is pending verification.
     */
    public function isPendingVerification(): bool
    {
        return $this->verification_status === 'pending';
    }

    /**
     * Mark as verified.
     */
    public function markAsVerified(?string $notes = null): void
    {
        $this->update([
            'verification_status' => 'verified',
            'verified_at' => now(),
            'status' => 'active',
            'activation_date' => now(),
            'verification_notes' => $notes,
        ]);
    }

    /**
     * Generate invite codes for teachers and students.
     */
    public function generateInviteCodes(): void
    {
        $this->update([
            'teacher_invite_code' => strtoupper(bin2hex(random_bytes(4))),
            'student_invite_code' => strtoupper(bin2hex(random_bytes(4))),
        ]);
    }

    /**
     * Get the unique teacher join link.
     */
    public function getTeacherJoinLink(): string
    {
        return route('school.join.teacher', ['code' => $this->teacher_invite_code]);
    }

    /**
     * Get the unique student join link.
     */
    public function getStudentJoinLink(): string
    {
        return route('school.join.student', ['code' => $this->student_invite_code]);
    }
}
