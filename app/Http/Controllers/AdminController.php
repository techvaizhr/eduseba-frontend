<?php

namespace App\Http\Controllers;

use App\Models\Lead;
use App\Models\SiteSetting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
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
        'youtube_video_url', 'video_title_bn', 'video_title_en', 'video_subtitle_bn',
        'video_subtitle_en', 'video_autoplay', 'show_video', 'stats_json', 'features_json',
        'plans_json', 'faqs_json', 'testimonials_json', 'extra_videos_json', 'demos_json',
        'show_features', 'show_demos', 'show_pricing', 'show_testimonials', 'show_faq', 'show_contact',
        'footer_text_bn', 'footer_text_en', 'seo_title', 'seo_description', 'seo_keywords',
        'google_analytics_id', 'google_tag_manager_id', 'google_search_console_verification',
        'google_verification_filename', 'facebook_pixel_id',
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
            if ($request->has($key)) {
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
}
