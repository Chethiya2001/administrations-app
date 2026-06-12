<?php

use Illuminate\Support\Facades\Route;

Route::redirect('/', '/login');

Route::inertia('/login', 'auth/login')->name('login');
Route::inertia('/campus', 'campus/index')->name('campus');
Route::redirect('/dashboard', '/campus');
