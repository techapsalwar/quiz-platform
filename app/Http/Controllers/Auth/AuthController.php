<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\LoginRequest;
use App\Http\Requests\Auth\RegisterRequest;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;

class AuthController extends Controller
{
    /**
     * Handle a login request.
     */
    public function login(LoginRequest $request): RedirectResponse
    {
        $credentials = $request->only('email', 'password');
        $remember = $request->boolean('remember');

        if (Auth::attempt($credentials, $remember)) {
            $request->session()->regenerate();

            // Redirect to dashboard route which handles role-based redirects
            $user = Auth::user();

            // Check if user is a school admin
            if ($user->organization && $user->organization->type === 'school' && $user->role === 'school_admin') {
                return redirect()->intended('/school/dashboard');
            }

            // Check if user is a teacher
            if ($user->organization && $user->organization->type === 'school' && $user->role === 'teacher') {
                return redirect()->intended('/teacher/dashboard');
            }

            // Check if user is a student
            if ($user->organization && $user->organization->type === 'school' && $user->role === 'student') {
                return redirect()->intended('/student/dashboard');
            }

            return redirect()->intended('/dashboard');
        }

        return back()->withErrors([
            'email' => 'The provided credentials do not match our records.',
        ])->onlyInput('email');
    }

    /**
     * Handle a registration request.
     */
    public function register(RegisterRequest $request): RedirectResponse
    {
        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => $request->password,
            'role' => 'student',
        ]);

        Auth::login($user);

        // Regular registration always goes to standard dashboard
        // School admins will be created through the school onboarding flow
        return redirect()->route('dashboard');
    }

    /**
     * Log the user out of the application.
     */
    public function logout(): RedirectResponse
    {
        Auth::logout();

        request()->session()->invalidate();
        request()->session()->regenerateToken();

        return redirect()->route('login');
    }
}
