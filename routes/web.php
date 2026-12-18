
<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AiAskController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\DeepSpaceController;
use App\Http\Controllers\DiscoveryController;
use App\Http\Controllers\FavoriteController;
use App\Http\Controllers\NoteController;

Route::inertia('/', 'welcome')->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', [DashboardController::class, 'index'])
        ->name('dashboard');

    Route::inertia('solar-system', 'solar-system')
        ->name('solar-system');

    Route::get('deep-space', [DeepSpaceController::class, 'index'])
        ->name('deep-space');

    Route::get('discoveries', [DiscoveryController::class, 'index'])
        ->name('discoveries');

    Route::resource('favorites', FavoriteController::class);
    Route::resource('notes', NoteController::class);

    Route::post('/ai-ask', [AiAskController::class, 'chat'])
        ->middleware('throttle:20,1')
        ->name('ai-ask');
});

require __DIR__.'/settings.php';
