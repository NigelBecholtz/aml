<?php

use App\Http\Controllers\HomeController;
use App\Http\Controllers\PlatformController;
use App\Http\Controllers\PricingController;
use App\Http\Controllers\SignupController;
use App\Http\Controllers\BlogController;
use App\Http\Controllers\Admin\PageController;
use App\Http\Controllers\Admin\SectionController;
use App\Http\Controllers\Admin\BlogController as AdminBlogController;
use App\Http\Middleware\EnsureUserIsAdmin;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

// Public routes
Route::get('/', [HomeController::class, 'index'])->name('home');
Route::get('/platform', [PlatformController::class, 'index'])->name('platform');
Route::get('/pricing', [PricingController::class, 'index'])->name('pricing');
Route::get('/blog', [BlogController::class, 'index'])->name('blog.index');
Route::get('/blog/{slug}', [BlogController::class, 'show'])->name('blog.show');

// API route for blog posts (public)
Route::get('/api/blog-posts', function () {
    $posts = \App\Models\BlogPost::where('is_published', true)
        ->orderBy('order')
        ->orderBy('published_at', 'desc')
        ->get();
    
    return response()->json(['posts' => $posts]);
});

// Signup routes
Route::prefix('signup')->name('signup.')->group(function () {
    Route::get('/', [SignupController::class, 'index'])->name('index');
    Route::match(['get', 'post'], '/summary', [SignupController::class, 'summary'])->name('summary');
    Route::post('/process', [SignupController::class, 'process'])->name('process');
    Route::get('/success', [SignupController::class, 'success'])->name('success');
    
    // Serve static assets for signup pages
    Route::get('/styles.css', function () {
        return response()->file(public_path('signup/styles.css'));
    });
    Route::get('/script.js', function () {
        return response()->file(public_path('signup/script.js'));
    });
    Route::get('/summary.js', function () {
        return response()->file(public_path('signup/summary.js'));
    });
    Route::get('/success.js', function () {
        return response()->file(public_path('signup/success.js'));
    });
});

// Authenticated routes
Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
});

// Admin routes (protected with admin middleware)
Route::middleware(['auth', 'verified', EnsureUserIsAdmin::class])->prefix('admin')->name('admin.')->group(function () {
    Route::resource('pages', PageController::class);
    Route::resource('sections', SectionController::class)->except(['show']);
    Route::resource('blog', AdminBlogController::class);
    
    Route::get('dashboard', function () {
        return Inertia::render('admin/dashboard');
    })->name('dashboard');
});

require __DIR__.'/settings.php';
