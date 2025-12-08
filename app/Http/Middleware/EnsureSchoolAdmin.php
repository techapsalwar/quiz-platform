<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureSchoolAdmin
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();

        // Check if user is authenticated
        if (! $user) {
            return redirect()->route('login');
        }

        // Check if user has organization
        if (! $user->organization) {
            abort(403, 'You must be part of an organization to access this page.');
        }

        // Check if organization is a school
        if ($user->organization->type !== 'school') {
            abort(403, 'This page is only accessible to school organizations.');
        }

        // Check if user is school admin
        if ($user->role !== 'school_admin') {
            abort(403, 'You must be a school administrator to access this page.');
        }

        return $next($request);
    }
}
