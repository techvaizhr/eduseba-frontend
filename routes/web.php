<?php

use App\Http\Controllers\AdminController;
use App\Http\Controllers\LandingController;
use Illuminate\Support\Facades\Route;

Route::get('/', [LandingController::class, 'index'])->name('home');
Route::get('/guide', [LandingController::class, 'guideIndex'])->name('guide.index');
Route::get('/guide/{slug}', function (string $slug) {
    return redirect("/{$slug}", 301);
})->where('slug', '[a-z0-9-]+');
Route::get('/about', [LandingController::class, 'about'])->name('page.about');
Route::get('/contact', [LandingController::class, 'contact'])->name('page.contact');
Route::get('/privacy', [LandingController::class, 'privacy'])->name('page.privacy');
Route::get('/terms', [LandingController::class, 'terms'])->name('page.terms');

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
    Route::post('/guides', [AdminController::class, 'storeGuide'])->name('admin.guides.store');
    Route::put('/guides/{guide}', [AdminController::class, 'updateGuide'])->name('admin.guides.update');
    Route::delete('/guides/{guide}', [AdminController::class, 'destroyGuide'])->name('admin.guides.destroy');
    Route::put('/leads/{lead}', [AdminController::class, 'updateLeadStatus'])->name('admin.leads.update');
    Route::delete('/leads/{lead}', [AdminController::class, 'destroyLead'])->name('admin.leads.destroy');
    Route::post('/account', [AdminController::class, 'updateAccount'])->name('admin.account.update');
});

// Root-level SEO-friendly Guide pages (must remain last)
Route::get('/{slug}', [LandingController::class, 'guideShow'])
    ->where('slug', '[a-z0-9-]+')
    ->name('guide.show');
