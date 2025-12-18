<?php

use Illuminate\Support\Facades\Route;

Route::get('/', fn() => inertia(
    'Home',
    ['message' => 'Halo dari Laravel ke React lewat Inertia!']
));

Route::prefix('habits')->group(function() {
    Route::get('/', fn() => inertia('Habits'));
    Route::get('/create', fn() => inertia('CreateHabit'));
});


// error page
Route::fallback(fn() => inertia('NotFound'));
