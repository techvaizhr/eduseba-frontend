<?php

namespace App\Http\Controllers;

use App\Models\Guide;
use App\Models\Lead;
use App\Models\SiteSetting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class AdminController extends Controller
{
    public function showLogin()
    {
        if (Auth::check()) {
            return redirect()->route('admin.dashboard');
        }

        return Inertia::render('Admin/Login', [
            'brandName' => SiteSetting::get('brand_name', 'EduSheba'),
            'brandLogo' => SiteSetting::get('brand_logo', ''),
        ]);
    }

    public function login(Request $request)
    {
        $credentials = $request->validate([
            'email' => 'required|email',
            'password' => 'required|string',
        ]);

        if (! Auth::attempt($credentials, $request->boolean('remember'))) {
            return back()->withErrors([
                'email' => 'ইমেইল বা পাসওয়ার্ড সঠিক নয়।',
            ]);
        }

        $request->session()->regenerate();

        return redirect()->intended(route('admin.dashboard'));
    }

    public function logout(Request $request)
    {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()->route('login');
    }

    public function dashboard()
    {
        return Inertia::render('Admin/Dashboard', [
            'settings' => SiteSetting::allMap(),
            'leads' => Lead::orderByDesc('id')->get(),
            'guides' => Guide::orderByDesc('id')->get(),
            'guideCategories' => LandingController::GUIDE_CATEGORIES,
            'stats' => [
                'total_leads' => Lead::count(),
                'new_leads' => Lead::where('status', 'new')->count(),
                'contacted_leads' => Lead::where('status', 'contacted')->count(),
                'converted_leads' => Lead::where('status', 'converted')->count(),
            ],
        ]);
    }

    private const ALLOWED_KEYS = [
        'brand_name', 'brand_tagline_bn', 'brand_tagline_en', 'primary_color', 'accent_color',
        'demo_url', 'demo_btn_bn', 'demo_btn_en', 'whatsapp_number', 'whatsapp_default_msg',
        'contact_phone', 'contact_email', 'contact_address_bn', 'contact_address_en',
        'facebook_url', 'youtube_url', 'hero_badge_bn', 'hero_badge_en',
        'hero_title_bn', 'hero_title_en', 'hero_subtitle_bn', 'hero_subtitle_en',
        'hero_tabs_json', 'institution_types_json', 'showcase_tabs_json', 'onboarding_steps_json',
        'comparison_old_image', 'comparison_new_image',
        'sms_cost_note', 'setup_cost_note', 'ai_price_note', 'form_assurance_text',
        'youtube_video_url', 'video_title_bn', 'video_title_en', 'video_subtitle_bn',
        'video_subtitle_en', 'video_autoplay', 'show_video', 'stats_json', 'features_json',
        'plans_json', 'faqs_json', 'testimonials_json', 'extra_videos_json', 'demos_json',
        'show_features', 'show_demos', 'show_pricing', 'show_testimonials', 'show_faq', 'show_contact',
        'footer_text_bn', 'footer_text_en', 'seo_title', 'seo_description', 'seo_keywords',
        'google_analytics_id', 'google_tag_manager_id', 'google_search_console_verification',
        'google_verification_filename', 'facebook_pixel_id',
        'hero_image',
        'page_about_title', 'page_about_body',
        'page_contact_title', 'page_contact_body',
        'page_privacy_title', 'page_privacy_body',
        'page_terms_title', 'page_terms_body',
    ];

    public function saveSettings(Request $request)
    {
        $request->validate([
            'primary_color' => ['nullable', 'regex:/^#[0-9a-fA-F]{3,8}$/'],
            'accent_color' => ['nullable', 'regex:/^#[0-9a-fA-F]{3,8}$/'],
            'google_analytics_id' => ['nullable', 'regex:/^G-[A-Za-z0-9-]+$/'],
            'google_tag_manager_id' => ['nullable', 'regex:/^GTM-[A-Za-z0-9]+$/'],
            'facebook_pixel_id' => ['nullable', 'regex:/^\d{5,25}$/'],
            'google_verification_filename' => ['nullable', 'regex:/^google[a-zA-Z0-9]+\.html$/'],
        ]);

        foreach (['brand_logo', 'brand_favicon', 'hero_image', 'main_video_file'] as $fileKey) {
            if ($request->hasFile($fileKey)) {
                $rules = $fileKey === 'main_video_file'
                    ? 'file|mimes:mp4,webm,mov|max:102400'
                    : 'image|mimes:jpg,jpeg,png,webp,ico|max:4096';
                $request->validate([$fileKey => $rules]);
                $path = $request->file($fileKey)->store('edusheba', 'public');
                SiteSetting::set($fileKey, '/storage/'.$path);
            }
        }

        foreach (self::ALLOWED_KEYS as $key) {
            if ($request->has($key) && ! $request->hasFile($key)) {
                SiteSetting::set($key, $request->input($key));
            }
        }

        return back()->with('success', 'ল্যান্ডিং পেজের সকল সেটিংস সফলভাবে সংরক্ষণ হয়েছে!');
    }

    public function uploadMedia(Request $request)
    {
        $request->validate([
            'file' => 'required|file|mimes:jpg,jpeg,png,webp,mp4,webm,mov|max:102400',
        ]);

        $path = $request->file('file')->store('edusheba', 'public');

        return response()->json([
            'ok' => true,
            'url' => '/storage/'.$path,
        ]);
    }

    public function updateLeadStatus(Request $request, Lead $lead)
    {
        $validated = $request->validate([
            'status' => 'required|in:new,contacted,converted,archived',
            'notes' => 'nullable|string|max:1000',
        ]);

        $lead->update($validated);

        return back()->with('success', 'লিডের স্ট্যাটাস আপডেট হয়েছে!');
    }

    public function destroyLead(Lead $lead)
    {
        $lead->delete();

        return back()->with('success', 'লিড মুছে ফেলা হয়েছে!');
    }

    public function updateAccount(Request $request)
    {
        $user = $request->user();
        $validated = $request->validate([
            'name' => 'required|string|max:150',
            'email' => 'required|email|max:150|unique:users,email,'.$user->id,
            'password' => 'nullable|string|min:6',
        ]);

        $data = [
            'name' => $validated['name'],
            'email' => $validated['email'],
        ];

        if (! empty($validated['password'])) {
            $data['password'] = Hash::make($validated['password']);
        }

        $user->update($data);

        return back()->with('success', 'অ্যাডমিন অ্যাকাউন্ট আপডেট হয়েছে!');
    }

    private function validateGuide(Request $request, ?int $ignoreId = null): array
    {
        $reserved = ['about', 'contact', 'privacy', 'terms', 'guide', 'zhadmin', 'lead', 'robots', 'sitemap'];
        $rawSlug = Str::slug((string) ($request->input('slug') ?: $request->input('title')));
        $request->merge(['slug' => $rawSlug]);

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'slug' => [
                'required',
                'string',
                'max:200',
                'regex:/^[a-z0-9-]+$/',
                Rule::notIn($reserved),
                Rule::unique('guides', 'slug')->ignore($ignoreId),
            ],
            'category' => 'required|string|max:80',
            'excerpt' => 'nullable|string|max:600',
            'cover_image' => 'nullable|string|max:500',
            'cover_alt' => 'nullable|string|max:255',
            'cover_caption' => 'nullable|string|max:255',
            'blocks_json' => 'nullable|string',
            'faq_json' => 'nullable|string',
            'seo_title' => 'nullable|string|max:255',
            'seo_description' => 'nullable|string|max:500',
            'focus_keyword' => 'nullable|string|max:150',
            'og_title' => 'nullable|string|max:255',
            'og_description' => 'nullable|string|max:500',
            'og_image' => 'nullable|string|max:500',
            'canonical_url' => 'nullable|string|max:500',
            'status' => 'required|in:draft,published',
            'is_featured' => 'nullable|boolean',
        ], [
            'slug.not_in' => 'এই URL slug সিস্টেমের জন্য সংরক্ষিত। অন্য একটি English slug দিন।',
            'slug.unique' => 'এই URL slug ইতিমধ্যে ব্যবহৃত হয়েছে।',
            'slug.regex' => 'Slug শুধুমাত্র ছোট হাতের ইংরেজি অক্ষর, সংখ্যা ও হাইফেন (-) হতে হবে।',
        ]);

        $validated['is_featured'] = $request->boolean('is_featured');
        if ($validated['status'] === 'published') {
            $validated['published_at'] = now();
        }

        return $validated;
    }

    private function clearGuideCache(): void
    {
        Cache::forget('eduseba_latest_guides_v1');
        Cache::forget('eduseba_all_guides_v1');
    }

    public function storeGuide(Request $request)
    {
        $data = $this->validateGuide($request);
        Guide::create($data);
        $this->clearGuideCache();

        return back()->with('success', 'নতুন গাইড সফলভাবে সংরক্ষণ করা হয়েছে!');
    }

    public function updateGuide(Request $request, Guide $guide)
    {
        $data = $this->validateGuide($request, $guide->id);
        if ($guide->published_at && $data['status'] === 'published') {
            $data['published_at'] = $guide->published_at;
        }
        $guide->update($data);
        $this->clearGuideCache();

        return back()->with('success', 'গাইড সফলভাবে আপডেট করা হয়েছে!');
    }

    public function destroyGuide(Guide $guide)
    {
        $guide->delete();
        $this->clearGuideCache();

        return back()->with('success', 'গাইড মুছে ফেলা হয়েছে!');
    }
}
