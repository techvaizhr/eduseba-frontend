<!DOCTYPE html>
<html lang="bn">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    @php
        $siteTitle = \App\Models\SiteSetting::get('seo_title', 'EduSheba — স্মার্ট স্কুল, কলেজ ও মাদ্রাসা ম্যানেজমেন্ট সফটওয়্যার');
        $siteDesc = \App\Models\SiteSetting::get('seo_description', 'অটো রুটিন, বায়োমেট্রিক/ZKTeco ক্লাউড হাজিরা, অনলাইন ভর্তি, পেমেন্ট গেটওয়ে, SMS এবং Google Drive অটো-ব্যাকআপসহ পূর্ণাঙ্গ শিক্ষা প্রতিষ্ঠান ম্যানেজমেন্ট সিস্টেম।');
        $favicon = \App\Models\SiteSetting::get('brand_favicon', '');
    @endphp
    <title inertia>{{ $siteTitle }}</title>
    <meta name="description" content="{{ $siteDesc }}">
    @if($favicon)
        <link rel="icon" href="{{ $favicon }}">
    @endif
    @viteReactRefresh
    @vite(['resources/css/app.css', 'resources/js/app.jsx'])
    @inertiaHead
</head>
<body class="antialiased bg-slate-50 text-slate-900">
    @inertia
</body>
</html>
