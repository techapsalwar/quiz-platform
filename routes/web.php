<?php

use App\Http\Controllers\Auth\AuthController;
use App\Http\Controllers\Auth\SocialAuthController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome');
});

Route::get('/auth/{provider}/redirect', [SocialAuthController::class, 'redirect'])->name('social.redirect');
Route::get('/auth/{provider}/callback', [SocialAuthController::class, 'callback'])->name('social.callback');

use App\Http\Controllers\QuizController;
use App\Http\Controllers\QuizSessionController;
use App\Http\Controllers\AssignmentController;

Route::middleware(['auth'])->group(function () {
    Route::get('/dashboard', function () {
        return Inertia::render('Dashboard', [
            'quizzes' => auth()->user()->quizzes()->latest()->get(),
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
