<?php

use App\Http\Controllers\AdminController;
use App\Http\Controllers\LandingController;
use Illuminate\Support\Facades\Route;

Route::get('/', [LandingController::class, 'index'])->name('home');
Route::post('/lead', [LandingController::class, 'submitLead'])->name('lead.submit');

Route::get('/login', [AdminController::class, 'showLogin'])->name('login');
Route::post('/login', [AdminController::class, 'login'])->name('login.post');
Route::post('/logout', [AdminController::class, 'logout'])->name('logout');

Route::middleware(['auth'])->prefix('admin')->group(function () {
    Route::get('/', [AdminController::class, 'dashboard'])->name('admin.dashboard');
    Route::post('/settings', [AdminController::class, 'saveSettings'])->name('admin.settings.save');
    Route::put('/leads/{lead}', [AdminController::class, 'updateLeadStatus'])->name('admin.leads.update');
    Route::delete('/leads/{lead}', [AdminController::class, 'destroyLead'])->name('admin.leads.destroy');
    Route::post('/account', [AdminController::class, 'updateAccount'])->name('admin.account.update');
});
