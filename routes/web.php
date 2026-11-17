<?php

use App\Http\Controllers\BallotController;
use Illuminate\Support\Facades\Route;

Route::get('/', [BallotController::class, 'index'])->name('home');

Route::get('{folder}/{file}', [BallotController::class, 'asset'])
    ->where('folder', 'assets|data|photos')
    ->where('file', '[A-Za-z0-9_\-]+\.[A-Za-z0-9]+')
    ->name('ballot.asset');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});

require __DIR__.'/settings.php';
