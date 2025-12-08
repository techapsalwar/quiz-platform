<?php

use App\Http\Controllers\Auth\AuthController;
use App\Http\Controllers\Auth\SchoolOnboardingController;
use App\Http\Controllers\Auth\SocialAuthController;
use App\Http\Controllers\School\DashboardController as SchoolDashboardController;
use App\Http\Controllers\School\TeacherController;
use App\Http\Controllers\Student\DashboardController as StudentDashboardController;
use App\Http\Controllers\Teacher\DashboardController as TeacherDashboardController;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome');
});

Route::get('/auth/{provider}/redirect', [SocialAuthController::class, 'redirect'])->name('social.redirect');
Route::get('/auth/{provider}/callback', [SocialAuthController::class, 'callback'])->name('social.callback');

use App\Http\Controllers\AssignmentController;
use App\Http\Controllers\QuizController;
use App\Http\Controllers\QuizSessionController;

Route::middleware(['auth'])->group(function () {
    // Dashboard - redirect based on user role
    Route::get('/dashboard', function () {
        $user = Auth::user();

        // If user is school admin, redirect to school dashboard
        if ($user->organization && $user->organization->type === 'school' && $user->role === 'school_admin') {
            return redirect()->route('school.dashboard');
        }

        // If user is teacher, redirect to teacher dashboard
        if ($user->organization && $user->organization->type === 'school' && $user->role === 'teacher') {
            return redirect()->route('teacher.dashboard');
        }

        // If user is student, redirect to student dashboard
        if ($user->organization && $user->organization->type === 'school' && $user->role === 'student') {
            return redirect()->route('student.dashboard');
        }

        // Default dashboard for regular users
        return Inertia::render('Dashboard', [
            'quizzes' => $user->quizzes()->latest()->get(),
        ]);
    })->name('dashboard');

    Route::get('/quizzes/create', [QuizController::class, 'create'])->name('quizzes.create');
    Route::post('/quizzes', [QuizController::class, 'store'])->name('quizzes.store');
    Route::get('/quizzes/{quiz}/edit', [QuizController::class, 'edit'])->name('quizzes.edit');
    Route::put('/quizzes/{quiz}', [QuizController::class, 'update'])->name('quizzes.update');
    Route::get('/quizzes/{quiz}/take', [QuizController::class, 'show'])->name('quizzes.show');
    Route::post('/quizzes/{quiz}/import', [QuizController::class, 'import'])->name('quizzes.import');
    Route::post('/quizzes/generate', [QuizController::class, 'generate'])->name('quizzes.generate');
    Route::post('/quizzes/parse-import', [QuizController::class, 'parseImport'])->name('quizzes.parse-import');
    Route::post('/quizzes/parse-document', [QuizController::class, 'parseDocument'])->name('quizzes.parse-document');

    Route::get('/performance', [App\Http\Controllers\PerformanceController::class, 'index'])->name('performance.index');
    Route::get('/performance/{session}', [App\Http\Controllers\PerformanceController::class, 'show'])->name('performance.show');

    // Live Quiz Routes
    Route::post('/quizzes/{quiz}/sessions', [QuizSessionController::class, 'store'])->name('quiz-sessions.store');
    Route::get('/sessions/{session}/host', [QuizSessionController::class, 'host'])->name('quiz-sessions.host');
    Route::get('/sessions/join', [QuizSessionController::class, 'showJoin'])->name('quiz-sessions.show-join');
    Route::post('/sessions/join', [QuizSessionController::class, 'join'])->name('quiz-sessions.join');
    Route::get('/sessions/{session}/live', [QuizSessionController::class, 'live'])->name('quiz-sessions.live');
    Route::post('/sessions/{session}/start', [QuizSessionController::class, 'start'])->name('quiz-sessions.start');
    Route::post('/sessions/{session}/next', [QuizSessionController::class, 'nextQuestion'])->name('quiz-sessions.next');
    Route::post('/sessions/{session}/respond', [QuizSessionController::class, 'submitResponse'])->name('quiz-sessions.respond');
    Route::post('/sessions/{session}/end', [QuizSessionController::class, 'end'])->name('quiz-sessions.end');

    // Assignment Routes
    Route::get('/quizzes/{quiz}/assignments', [AssignmentController::class, 'index'])->name('assignments.index');
    Route::get('/quizzes/{quiz}/assignments/create', [AssignmentController::class, 'create'])->name('assignments.create');
    Route::post('/quizzes/{quiz}/assignments', [AssignmentController::class, 'store'])->name('assignments.store');
    Route::get('/assignments/{assignment}/manage', [AssignmentController::class, 'manage'])->name('assignments.manage');
    Route::put('/assignments/{assignment}', [AssignmentController::class, 'update'])->name('assignments.update');
    Route::delete('/assignments/{assignment}', [AssignmentController::class, 'destroy'])->name('assignments.destroy');
    Route::post('/assignments/{assignment}/start', [AssignmentController::class, 'startAttempt'])->name('assignments.start');
    Route::get('/assignments/{assignment}/take/{attempt}', [AssignmentController::class, 'take'])->name('assignments.take');
    Route::post('/assignments/{assignment}/submit/{attempt}', [AssignmentController::class, 'submit'])->name('assignments.submit');
    Route::get('/assignments/{assignment}/result/{attempt}', [AssignmentController::class, 'result'])->name('assignments.result');
});

// Public assignment access route (no auth required to view, auth required to attempt)
Route::get('/a/{code}', [AssignmentController::class, 'show'])->name('assignments.show');

Route::get('/login', function () {
    return Inertia::render('Auth/Login');
})->name('login');

Route::post('/login', [AuthController::class, 'login']);

Route::get('/register', function () {
    return Inertia::render('Auth/Register');
})->name('register');

Route::post('/register', [AuthController::class, 'register']);

Route::post('/logout', [AuthController::class, 'logout'])->name('logout');

// School Onboarding Routes
Route::get('/school-register', [SchoolOnboardingController::class, 'show'])->name('school.register');
Route::post('/school-register', [SchoolOnboardingController::class, 'store'])->name('school.register.store');

Route::middleware(['auth'])->group(function () {
    Route::get('/school/onboarding/verify/{registration}', [SchoolOnboardingController::class, 'showVerification'])->name('school.onboarding.verify');
    Route::get('/school/verify-email/{registration}/{token}', [SchoolOnboardingController::class, 'verifyEmail'])->name('school.verify-email');
    Route::get('/school/onboarding/setup/{registration}', [SchoolOnboardingController::class, 'showSetup'])->name('school.onboarding.setup');
    Route::post('/school/onboarding/complete/{registration}', [SchoolOnboardingController::class, 'complete'])->name('school.onboarding.complete');

    // School Management Routes - Protected by school_admin middleware
    Route::middleware(['App\\Http\\Middleware\\EnsureSchoolAdmin'])->prefix('school')->name('school.')->group(function () {
        // School Dashboard
        Route::get('/dashboard', [SchoolDashboardController::class, 'index'])->name('dashboard');

        // Teacher Management
        Route::resource('teachers', TeacherController::class);

        // Students Management (placeholder)
        Route::get('/students', function () {
            return Inertia::render('School/Students/Index');
        })->name('students.index');

        // Quiz Activity (placeholder)
        Route::get('/quizzes/activity', function () {
            return Inertia::render('School/Quizzes/Activity');
        })->name('quizzes.activity');

        // Analytics (placeholder)
        Route::get('/analytics/performance', function () {
            return Inertia::render('School/Analytics/Performance');
        })->name('analytics.performance');

        Route::get('/analytics', function () {
            return Inertia::render('School/Analytics/Index');
        })->name('analytics');

        // Settings (placeholder)
        Route::get('/settings', function () {
            return Inertia::render('School/Settings');
        })->name('settings');
    });

    // Teacher Dashboard Routes - Protected by teacher middleware
    Route::middleware(['App\\Http\\Middleware\\EnsureTeacher'])->prefix('teacher')->name('teacher.')->group(function () {
        // Teacher Dashboard
        Route::get('/dashboard', [TeacherDashboardController::class, 'index'])->name('dashboard');

        // My Quizzes
        Route::get('/quizzes', [TeacherDashboardController::class, 'quizzes'])->name('quizzes.index');

        // Live Sessions
        Route::get('/sessions', function () {
            return Inertia::render('Teacher/Sessions/Index');
        })->name('sessions.index');

        // Student Performance
        Route::get('/performance', function () {
            return Inertia::render('Teacher/Performance/Index');
        })->name('performance.index');

        // Assignments
        Route::get('/assignments', function () {
            return Inertia::render('Teacher/Assignments/Index');
        })->name('assignments.index');

        // Settings
        Route::get('/settings', function () {
            return Inertia::render('Teacher/Settings');
        })->name('settings');

        // Enroll Student
        Route::get('/enroll-student', function () {
            return Inertia::render('Teacher/EnrollStudent');
        })->name('enroll.show');

        Route::post('/enroll-student', [TeacherDashboardController::class, 'enrollStudent'])->name('enroll.store');

        // Quiz Actions
        Route::post('/quizzes/{quiz}/practice', [TeacherDashboardController::class, 'practiceSolo'])->name('practice');
        Route::post('/quizzes/{quiz}/host', [TeacherDashboardController::class, 'startLiveSession'])->name('host');
        Route::post('/quizzes/{quiz}/assign', [TeacherDashboardController::class, 'createAssignment'])->name('assign');
    });

    // Student Dashboard Routes - Protected by student middleware
    Route::middleware(['App\\Http\\Middleware\\EnsureStudent'])->prefix('student')->name('student.')->group(function () {
        // Student Dashboard
        Route::get('/dashboard', [StudentDashboardController::class, 'index'])->name('dashboard');

        // My Progress
        Route::get('/progress', function () {
            return Inertia::render('Student/Progress/Index');
        })->name('progress.index');

        // Assignments
        Route::get('/assignments', function () {
            return Inertia::render('Student/Assignments/Index');
        })->name('assignments.index');

        // Leaderboard
        Route::get('/leaderboard', function () {
            return Inertia::render('Student/Leaderboard/Index');
        })->name('leaderboard.index');

        // Achievements
        Route::get('/achievements', function () {
            return Inertia::render('Student/Achievements/Index');
        })->name('achievements.index');

        // Practice
        Route::get('/practice', function () {
            return Inertia::render('Student/Practice/Index');
        })->name('practice.index');

        // Settings
        Route::get('/settings', function () {
            return Inertia::render('Student/Settings');
        })->name('settings');
    });
});
