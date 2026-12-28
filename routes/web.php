<?php

use App\Http\Controllers\AdminController;
use App\Http\Controllers\LandingController;
use Illuminate\Support\Facades\Route;

Route::get('/', [LandingController::class, 'index'])->name('home');
Route::get('/robots.txt', [LandingController::class, 'robotsTxt'])->name('seo.robots');
Route::get('/sitemap.xml', [LandingController::class, 'sitemapXml'])->name('seo.sitemap');
Route::get('/{filename}', [LandingController::class, 'googleVerificationFile'])
    ->where('filename', '^google[a-zA-Z0-9]+\.html$')
    ->name('seo.google-verify');
Route::post('/lead', [LandingController::class, 'submitLead'])
    ->middleware('throttle:5,1')
    ->name('lead.submit');

Route::get('/zhadmin/login', [AdminController::class, 'showLogin'])->name('login');
Route::post('/zhadmin/login', [AdminController::class, 'login'])
    ->middleware('throttle:6,1')
    ->name('login.post');
Route::post('/zhadmin/logout', [AdminController::class, 'logout'])->name('logout');

Route::middleware(['auth'])->prefix('zhadmin')->group(function () {
    Route::get('/', [AdminController::class, 'dashboard'])->name('admin.dashboard');
    Route::post('/settings', [AdminController::class, 'saveSettings'])->name('admin.settings.save');
    Route::post('/upload-media', [AdminController::class, 'uploadMedia'])
        ->middleware('throttle:20,1')
        ->name('admin.upload-media');
    Route::put('/leads/{lead}', [AdminController::class, 'updateLeadStatus'])->name('admin.leads.update');
    Route::delete('/leads/{lead}', [AdminController::class, 'destroyLead'])->name('admin.leads.destroy');
    Route::post('/account', [AdminController::class, 'updateAccount'])->name('admin.account.update');
});
