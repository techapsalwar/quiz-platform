<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('school_registrations', function (Blueprint $table) {
            $table->id();

            // Admin Information
            $table->string('admin_name');
            $table->string('admin_email')->unique();

            // School Information
            $table->string('school_name');
            $table->enum('school_type', ['elementary', 'middle', 'high_school', 'college', 'other'])->default('high_school');
            $table->string('email_domain'); // e.g., school.edu
            $table->string('country')->default('India');
            $table->string('state');
            $table->string('student_count'); // Range like "100-500"
            $table->string('teacher_count'); // Range like "10-50"
            $table->string('school_logo')->nullable();

            // Verification
            $table->enum('verification_method', ['email', 'domain', 'document'])->default('email');
            $table->string('official_email')->nullable();
            $table->enum('verification_status', ['pending', 'verified', 'rejected'])->default('pending');
            $table->timestamp('verified_at')->nullable();
            $table->text('verification_notes')->nullable();

            // Configuration
            $table->enum('subscription_plan', ['free', 'pro', 'enterprise'])->default('free');
            $table->integer('academic_year');
            $table->enum('teacher_join_method', ['domain', 'invite_link', 'approval'])->default('domain');
            $table->enum('student_join_method', ['invitation', 'code', 'approval'])->default('invitation');

            // Invitation Code for teachers/students
            $table->string('teacher_invite_code', 8)->nullable()->unique();
            $table->string('student_invite_code', 8)->nullable()->unique();

            // Organization Relationship
            $table->foreignId('organization_id')->nullable()->constrained()->nullOnDelete();

            // Admin User Relationship
            $table->foreignId('admin_user_id')->nullable()->constrained('users')->nullOnDelete();

            // Status
            $table->enum('status', ['draft', 'pending_verification', 'active', 'rejected'])->default('draft');
            $table->timestamp('activation_date')->nullable();

            $table->timestamps();
            $table->softDeletes();

            // Indexes
            $table->index('email_domain');
            $table->index('verification_status');
            $table->index('status');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('school_registrations');
    }
};
