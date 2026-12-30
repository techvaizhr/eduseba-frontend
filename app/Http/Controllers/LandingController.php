<?php

namespace App\Http\Controllers;

use App\Models\Guide;
use App\Models\Lead;
use App\Models\SiteSetting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Inertia\Inertia;

class LandingController extends Controller
{
    public const GUIDE_CATEGORIES = [
        'মাদ্রাসা',
        'স্কুল-কলেজ',
        'কিন্ডারগার্টেন',
        'হাজিরা',
        'ফি-বকেয়া',
        'পরীক্ষা-AI',
        'ভর্তি',
        'সাধারণ',
    ];

    public function index()
    {
        $settings = SiteSetting::allMap();
        $latestGuides = Cache::remember('eduseba_latest_guides_v1', 600, function () {
            return Guide::where('status', 'published')
                ->orderByDesc('is_featured')
                ->orderByDesc('published_at')
                ->orderByDesc('id')
                ->take(3)
                ->get(['id', 'title', 'slug', 'category', 'excerpt', 'cover_image', 'cover_alt', 'published_at', 'updated_at']);
        });

        return Inertia::render('Home', [
            'settings' => $settings,
            'latestGuides' => $latestGuides,
            'seo' => [
                'title' => $settings['seo_title'] ?? 'EduSeba — স্কুল, কলেজ, কিন্ডারগার্টেন ও মাদ্রাসা ম্যানেজমেন্ট সফটওয়্যার',
                'description' => $settings['seo_description'] ?? 'স্কুল, কলেজ, কিন্ডারগার্টেন ও মাদ্রাসা পরিচালনার পূর্ণাঙ্গ ডিজিটাল সফটওয়্যার।',
                'canonical' => url('/'),
                'type' => 'website',
            ],
        ]);
    }

    public function guideIndex()
    {
        $settings = SiteSetting::allMap();
        $guides = Cache::remember('eduseba_all_guides_v1', 600, function () {
            return Guide::where('status', 'published')
                ->orderByDesc('is_featured')
                ->orderByDesc('published_at')
                ->orderByDesc('id')
                ->get(['id', 'title', 'slug', 'category', 'excerpt', 'cover_image', 'cover_alt', 'is_featured', 'published_at', 'updated_at']);
        });

        return Inertia::render('GuideIndex', [
            'guides' => $guides,
            'categories' => self::GUIDE_CATEGORIES,
            'settings' => $settings,
            'seo' => [
                'title' => 'গাইড ও তথ্য — ' . ($settings['brand_name'] ?? 'EduSeba'),
                'description' => 'মাদ্রাসা, স্কুল, কলেজ ও কিন্ডারগার্টেন পরিচালনা, ডিজিটাল হাজিরা, ফি-বকেয়া ও অনলাইন ভর্তি বিষয়ক বিস্তারিত গাইড।',
                'canonical' => url('/guide'),
                'type' => 'website',
            ],
        ]);
    }

    public function guideShow(string $slug)
    {
        $guide = Guide::where('slug', $slug)
            ->where('status', 'published')
            ->firstOrFail();

        $settings = SiteSetting::allMap();
        $relatedGuides = Guide::where('status', 'published')
            ->where('id', '!=', $guide->id)
            ->orderByDesc('published_at')
            ->orderByDesc('id')
            ->take(3)
            ->get(['id', 'title', 'slug', 'category', 'excerpt', 'cover_image', 'cover_alt', 'published_at']);

        return Inertia::render('GuideShow', [
            'guide' => $guide,
            'relatedGuides' => $relatedGuides,
            'settings' => $settings,
            'seo' => [
                'title' => $guide->seo_title ?: ($guide->title . ' — ' . ($settings['brand_name'] ?? 'EduSeba')),
                'description' => $guide->seo_description ?: ($guide->excerpt ?: $guide->title),
                'og_title' => $guide->og_title ?: $guide->seo_title ?: $guide->title,
                'og_description' => $guide->og_description ?: $guide->seo_description ?: $guide->excerpt,
                'og_image' => $guide->og_image ?: $guide->cover_image,
                'canonical' => $guide->canonical_url ?: url('/' . $guide->slug),
                'type' => 'article',
                'published_at' => optional($guide->published_at ?: $guide->created_at)->toAtomString(),
                'updated_at' => optional($guide->updated_at)->toAtomString(),
            ],
        ]);
    }

    public function about()
    {
        $settings = SiteSetting::allMap();
        return Inertia::render('StaticPage', [
            'pageKey' => 'about',
            'title' => $settings['page_about_title'] ?? 'আমাদের সম্পর্কে — EduSeba',
            'content' => $settings['page_about_body'] ?? '',
            'settings' => $settings,
            'seo' => [
                'title' => 'আমাদের সম্পর্কে — ' . ($settings['brand_name'] ?? 'EduSeba'),
                'description' => $settings['seo_description'] ?? '',
                'canonical' => url('/about'),
                'type' => 'website',
            ],
        ]);
    }

    public function contact()
    {
        $settings = SiteSetting::allMap();
        return Inertia::render('StaticPage', [
            'pageKey' => 'contact',
            'title' => $settings['page_contact_title'] ?? 'যোগাযোগ — EduSeba',
            'content' => $settings['page_contact_body'] ?? '',
            'settings' => $settings,
            'seo' => [
                'title' => 'যোগাযোগ — ' . ($settings['brand_name'] ?? 'EduSeba'),
                'description' => 'EduSeba টিমের সাথে যোগাযোগ করুন — ফ্রি ডেমো ও পরামর্শ।',
                'canonical' => url('/contact'),
                'type' => 'website',
            ],
        ]);
    }

    public function privacy()
    {
        $settings = SiteSetting::allMap();
        $title = $settings['page_privacy_title'] ?? 'গোপনীয়তা নীতি';
        return Inertia::render('StaticPage', [
            'pageKey' => 'privacy',
            'title' => $title,
            'content' => $settings['page_privacy_body'] ?? '',
            'settings' => $settings,
            'seo' => [
                'title' => $title . ' — ' . ($settings['brand_name'] ?? 'EduSeba'),
                'description' => 'EduSeba গোপনীয়তা নীতি',
                'canonical' => url('/privacy'),
                'type' => 'website',
            ],
        ]);
    }

    public function terms()
    {
        $settings = SiteSetting::allMap();
        $title = $settings['page_terms_title'] ?? 'শর্তাবলী';
        return Inertia::render('StaticPage', [
            'pageKey' => 'terms',
            'title' => $title,
            'content' => $settings['page_terms_body'] ?? '',
            'settings' => $settings,
            'seo' => [
                'title' => $title . ' — ' . ($settings['brand_name'] ?? 'EduSeba'),
                'description' => 'EduSeba ব্যবহারের শর্তাবলী',
                'canonical' => url('/terms'),
                'type' => 'website',
            ],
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
        $staticPaths = [
            ['loc' => "{$baseUrl}/", 'lastmod' => $lastmod, 'priority' => '1.0'],
            ['loc' => "{$baseUrl}/guide", 'lastmod' => $lastmod, 'priority' => '0.9'],
            ['loc' => "{$baseUrl}/about", 'lastmod' => $lastmod, 'priority' => '0.7'],
            ['loc' => "{$baseUrl}/contact", 'lastmod' => $lastmod, 'priority' => '0.7'],
            ['loc' => "{$baseUrl}/privacy", 'lastmod' => $lastmod, 'priority' => '0.4'],
            ['loc' => "{$baseUrl}/terms", 'lastmod' => $lastmod, 'priority' => '0.4'],
        ];

        $guides = Guide::where('status', 'published')
            ->orderByDesc('updated_at')
            ->get(['slug', 'updated_at']);

        $xml = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n"
            . "<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">\n";

        foreach ($staticPaths as $u) {
            $xml .= "  <url>\n"
                . "    <loc>" . e($u['loc']) . "</loc>\n"
                . "    <lastmod>{$u['lastmod']}</lastmod>\n"
                . "    <changefreq>weekly</changefreq>\n"
                . "    <priority>{$u['priority']}</priority>\n"
                . "  </url>\n";
        }

        foreach ($guides as $g) {
            $gLast = optional($g->updated_at)->toAtomString() ?: $lastmod;
            $xml .= "  <url>\n"
                . "    <loc>" . e("{$baseUrl}/{$g->slug}") . "</loc>\n"
                . "    <lastmod>{$gLast}</lastmod>\n"
                . "    <changefreq>weekly</changefreq>\n"
                . "    <priority>0.85</priority>\n"
                . "  </url>\n";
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
            'institution_type' => 'nullable|string|max:60',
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
