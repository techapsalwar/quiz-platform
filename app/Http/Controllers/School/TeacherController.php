<?php

namespace App\Http\Controllers\School;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules\Password;
use Inertia\Inertia;
use Inertia\Response;

class TeacherController extends Controller
{
    /**
     * Display a listing of the teachers.
     */
    public function index(Request $request): Response
    {
        $organization = $request->user()->organization;

        $teachers = User::where('organization_id', $organization->id)
            ->where('role', 'teacher')
            ->withCount([
                'quizzes',
                'quizzes as quizzes_last_week' => function ($query) {
                    $query->where('created_at', '>=', now()->subWeek());
                },
            ])
            ->orderBy('created_at', 'desc')
            ->paginate(15);

        return Inertia::render('School/Teachers/Index', [
            'teachers' => $teachers->through(fn ($teacher) => [
                'id' => $teacher->id,
                'name' => $teacher->name,
                'email' => $teacher->email,
                'subject' => $teacher->subject ?? null,
                'quizzes_count' => $teacher->quizzes_count ?? 0,
                'quizzes_last_week' => $teacher->quizzes_last_week ?? 0,
                'created_at' => $teacher->created_at->format('M d, Y'),
                'status' => 'active',
            ]),
        ]);
    }

    /**
     * Show the form for creating a new teacher.
     */
    public function create(): Response
    {
        return Inertia::render('School/Teachers/Create');
    }

    /**
     * Store a newly created teacher.
     */
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => ['required', 'confirmed', Password::defaults()],
            'subject' => 'nullable|string|max:255',
        ]);

        User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
            'role' => 'teacher',
            'organization_id' => $request->user()->organization_id,
            'subject' => $validated['subject'] ?? null,
        ]);

        return redirect()->route('school.teachers.index')
            ->with('success', 'Teacher added successfully!');
    }

    /**
     * Display the specified teacher.
     */
    public function show(Request $request, User $teacher): Response
    {
        // Ensure teacher belongs to the same organization
        if ($teacher->organization_id !== $request->user()->organization_id) {
            abort(403);
        }

        $teacher->load(['quizzes' => function ($query) {
            $query->latest()->limit(10);
        }]);

        return Inertia::render('School/Teachers/Show', [
            'teacher' => [
                'id' => $teacher->id,
                'name' => $teacher->name,
                'email' => $teacher->email,
                'subject' => $teacher->subject,
                'created_at' => $teacher->created_at->format('M d, Y'),
                'quizzes' => $teacher->quizzes->map(fn ($quiz) => [
                    'id' => $quiz->id,
                    'title' => $quiz->title,
                    'created_at' => $quiz->created_at->diffForHumans(),
                ]),
            ],
        ]);
    }

    /**
     * Show the form for editing the teacher.
     */
    public function edit(Request $request, User $teacher): Response
    {
        // Ensure teacher belongs to the same organization
        if ($teacher->organization_id !== $request->user()->organization_id) {
            abort(403);
        }

        return Inertia::render('School/Teachers/Edit', [
            'teacher' => [
                'id' => $teacher->id,
                'name' => $teacher->name,
                'email' => $teacher->email,
                'subject' => $teacher->subject,
            ],
        ]);
    }

    /**
     * Update the teacher.
     */
    public function update(Request $request, User $teacher): RedirectResponse
    {
        // Ensure teacher belongs to the same organization
        if ($teacher->organization_id !== $request->user()->organization_id) {
            abort(403);
        }

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users,email,'.$teacher->id,
            'subject' => 'nullable|string|max:255',
        ]);

        $teacher->update($validated);

        return redirect()->route('school.teachers.index')
            ->with('success', 'Teacher updated successfully!');
    }

    /**
     * Remove the teacher.
     */
    public function destroy(Request $request, User $teacher): RedirectResponse
    {
        // Ensure teacher belongs to the same organization
        if ($teacher->organization_id !== $request->user()->organization_id) {
            abort(403);
        }

        $teacher->delete();

        return redirect()->route('school.teachers.index')
            ->with('success', 'Teacher removed successfully!');
    }
}
