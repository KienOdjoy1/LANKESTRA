<?php

namespace App\Http\Controllers;

use App\Models\Favorite;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class FavoriteController extends Controller
{
    public function index(Request $request): Response
    {
        $favorites = $request->user()
            ->favorites()
            ->latest()
            ->paginate(12)
            ->withQueryString();

        return Inertia::render('favorites', [
            'favorites' => $favorites,
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('favorites');
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'type' => ['required', 'string', 'max:50'],
            'external_id' => ['nullable', 'string', 'max:255'],
            'title' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string', 'max:10000'],
            'image_url' => ['nullable', 'url', 'max:2048'],
            'source_url' => ['nullable', 'url', 'max:2048'],
            'metadata' => ['nullable', 'array'],
        ]);

        $request->user()->favorites()->create($validated);

        return back()->with('success', 'Added to your favorites!');
    }

    public function show(Request $request, Favorite $favorite): Response
    {
        abort_unless($favorite->user_id === $request->user()->id, 404);

        return Inertia::render('favorites', [
            'selectedFavorite' => $favorite,
        ]);
    }

    public function edit(Request $request, Favorite $favorite): Response
    {
        abort_unless($favorite->user_id === $request->user()->id, 404);

        return Inertia::render('favorites', [
            'editingFavorite' => $favorite,
        ]);
    }

    public function update(Request $request, Favorite $favorite): RedirectResponse
    {
        abort_unless($favorite->user_id === $request->user()->id, 404);

        $validated = $request->validate([
            'type' => ['sometimes', 'required', 'string', 'max:50'],
            'external_id' => ['nullable', 'string', 'max:255'],
            'title' => ['sometimes', 'required', 'string', 'max:255'],
            'description' => ['nullable', 'string', 'max:10000'],
            'image_url' => ['nullable', 'url', 'max:2048'],
            'source_url' => ['nullable', 'url', 'max:2048'],
            'metadata' => ['nullable', 'array'],
        ]);

        $favorite->update($validated);

        return redirect()->route('favorites.index')
            ->with('success', 'Favorite updated successfully!');
    }

    public function destroy(Request $request, Favorite $favorite): RedirectResponse
    {
        abort_unless($favorite->user_id === $request->user()->id, 404);

        $favorite->delete();

        return back()->with('success', 'Favorite removed successfully!');
    }
}
