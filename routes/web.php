<?php

use Inertia\Inertia;
use Illuminate\Support\Facades\Route;
use Illuminate\Foundation\Application;
use App\Http\Controllers\BookController;
use App\Http\Controllers\ProfileController;

Route::get('/create', [BookController::class, 'create'])->name('books.create');
Route::post('/create', [BookController::class, 'store'])->name('books.store');
Route::get('/ascending', [BookController::class, 'ascending'])->name('books.ascending');
Route::get('/descending', [BookController::class, 'descending'])->name('books.descending');

Route::get('/', function () {
    return redirect()->route('books.create');
});


require __DIR__.'/auth.php';
