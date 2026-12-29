<?php

namespace App\Http\Controllers;

use App\Models\Lead;
use App\Models\SiteSetting;
use Illuminate\Http\Request;
use Inertia\Inertia;

class LandingController extends Controller
{
    public function index()
    {
        return Inertia::render('Home', [
            'settings' => SiteSetting::allMap(),
        ]);
    }

    public function robotsTxt()
    {
        $sitemapUrl = url('/sitemap.xml');
        $content = "User-agent: *\nAllow: /\nDisallow: /zhadmin\n\nSitemap: {$sitemapUrl}\n";

        return response($content, 200)->header('Content-Type', 'text/plain');
    }

    public function sitemapXml()
    {
        $baseUrl = rtrim(url('/'), '/');
        $lastmod = now()->toAtomString();
        $excludedPrefixes = ['zhadmin', 'api', 'sanctum', '_ignition', 'up', 'robots.txt', 'sitemap.xml'];

        $paths = collect(\Illuminate\Support\Facades\Route::getRoutes())
            ->filter(function ($route) use ($excludedPrefixes) {
                if (! in_array('GET', $route->methods(), true)) {
                    return false;
                }
                $uri = ltrim($route->uri(), '/');
                if (str_contains($uri, '{')) {
                    return false;
                }
                foreach ($excludedPrefixes as $prefix) {
                    if ($uri === $prefix || str_starts_with($uri, $prefix . '/')) {
                        return false;
                    }
                }
                return true;
            })
            ->map(fn ($route) => '/' . ltrim($route->uri(), '/'))
            ->map(fn ($p) => $p === '//' ? '/' : $p)
            ->unique()
            ->values();

        if ($paths->isEmpty()) {
            $paths = collect(['/']);
        }

        $xml = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n"
            ."<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">\n";
        foreach ($paths as $path) {
            $loc = $path === '/' ? "{$baseUrl}/" : "{$baseUrl}{$path}";
            $priority = $path === '/' ? '1.0' : '0.8';
            $xml .= "  <url>\n"
                ."    <loc>" . e($loc) . "</loc>\n"
                ."    <lastmod>{$lastmod}</lastmod>\n"
                ."    <changefreq>weekly</changefreq>\n"
                ."    <priority>{$priority}</priority>\n"
                ."  </url>\n";
        }
        $xml .= "</urlset>\n";

        return response($xml, 200)->header('Content-Type', 'application/xml');
    }

    public function googleVerificationFile(string $filename)
    {
        $saved = trim((string) SiteSetting::get('google_verification_filename', ''));
        if ($saved === '' || $saved !== $filename) {
            abort(404);
        }

        return response("google-site-verification: {$filename}", 200)
            ->header('Content-Type', 'text/html');
    }

    public function submitLead(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:150',
            'institution_name' => 'nullable|string|max:200',
            'phone' => 'required|string|max:40',
            'email' => 'nullable|email|max:150',
            'student_count' => 'nullable|string|max:50',
            'plan_interest' => 'nullable|string|max:100',
            'message' => 'nullable|string|max:2000',
        ], [
            'name.required' => 'আপনার নাম লিখুন।',
            'phone.required' => 'মোবাইল নম্বর অবশ্যই দিতে হবে।',
        ]);

        Lead::create($validated);

        return back()->with('success', 'আপনার তথ্য সফলভাবে পাঠানো হয়েছে! আমাদের টিম শীঘ্রই আপনার সাথে যোগাযোগ করবে।');
    }
}
