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
        $xml = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n"
            ."<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">\n"
            ."  <url>\n"
            ."    <loc>{$baseUrl}/</loc>\n"
            ."    <lastmod>{$lastmod}</lastmod>\n"
            ."    <changefreq>weekly</changefreq>\n"
            ."    <priority>1.0</priority>\n"
            ."  </url>\n"
            ."</urlset>\n";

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
