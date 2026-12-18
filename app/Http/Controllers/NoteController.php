<?php

namespace App\Http\Controllers;

use App\Models\Note;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class NoteController extends Controller
{
    public function index(Request $request): Response
    {
        $notes = $request->user()
            ->notes()
            ->latest()
            ->paginate(12)
            ->withQueryString();

        return Inertia::render('notes', [
            'notes' => $notes,
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('notes');
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'content' => ['required', 'string', 'max:50000'],
            'category' => ['nullable', 'string', 'max:100'],
        ]);

        $request->user()->notes()->create($validated);

        return redirect()->route('notes.index')
            ->with('success', 'Note created successfully!');
    }

    public function show(Request $request, Note $note): Response
    {
        abort_unless($note->user_id === $request->user()->id, 404);

        return Inertia::render('notes', [
            'selectedNote' => $note,
        ]);
    }

    public function edit(Request $request, Note $note): Response
    {
        abort_unless($note->user_id === $request->user()->id, 404);

        return Inertia::render('notes', [
            'editingNote' => $note,
        ]);
    }

    public function update(Request $request, Note $note): RedirectResponse
    {
        abort_unless($note->user_id === $request->user()->id, 404);

        $validated = $request->validate([
            'title' => ['sometimes', 'required', 'string', 'max:255'],
            'content' => ['sometimes', 'required', 'string', 'max:50000'],
            'category' => ['nullable', 'string', 'max:100'],
        ]);

        $note->update($validated);

        return redirect()->route('notes.index')
            ->with('success', 'Note updated successfully!');
    }

    public function destroy(Request $request, Note $note): RedirectResponse
    {
        abort_unless($note->user_id === $request->user()->id, 404);

        $note->delete();

        return redirect()->route('notes.index')
            ->with('success', 'Note deleted successfully!');
    }
}
