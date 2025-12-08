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
        Schema::create('assignments', function (Blueprint $table) {
            $table->id();
            $table->foreignId('quiz_id')->constrained()->cascadeOnDelete();
            $table->foreignId('creator_id')->constrained('users')->cascadeOnDelete();
            $table->string('code', 8)->unique(); // Shareable link code
            $table->string('title')->nullable();
            $table->timestamp('deadline')->nullable(); // When the assignment expires
            $table->boolean('is_active')->default(true);
            $table->integer('max_attempts')->default(1); // How many times a user can take it
            $table->boolean('show_answers_after')->default(true); // Show answers after completion
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('assignments');
    }
};
