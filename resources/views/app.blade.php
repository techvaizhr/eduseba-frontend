<!DOCTYPE html>
<html lang="bn">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    @php
        $seoProp = $page['props']['seo'] ?? [];
        $brandName = \App\Models\SiteSetting::get('brand_name', 'EduSeba');
        if (strcasecmp($brandName, 'EduSheba') === 0) {
            $brandName = 'EduSeba';
        }
        $siteTitle = $seoProp['title'] ?? \App\Models\SiteSetting::get('seo_title', 'EduSeba — স্কুল, কলেজ, কিন্ডারগার্টেন ও মাদ্রাসা ম্যানেজমেন্ট সফটওয়্যার');
        $siteDesc = $seoProp['description'] ?? \App\Models\SiteSetting::get('seo_description', 'স্কুল, কলেজ, কিন্ডারগার্টেন ও মাদ্রাসা পরিচালনার পূর্ণাঙ্গ ডিজিটাল সফটওয়্যার।');
        $siteKeywords = \App\Models\SiteSetting::get('seo_keywords', 'eduseba, school management software bangladesh, madrasa software, kindergarten management, biometric attendance');
        $favicon = \App\Models\SiteSetting::get('brand_favicon', '');
        $brandLogo = \App\Models\SiteSetting::get('brand_logo', '');
        $ogTitle = $seoProp['og_title'] ?? $siteTitle;
        $ogDesc = $seoProp['og_description'] ?? $siteDesc;
        $ogImage = $seoProp['og_image'] ?? (\App\Models\SiteSetting::get('og_image', '') ?: \App\Models\SiteSetting::get('hero_image', '') ?: $brandLogo);
        $ogType = $seoProp['type'] ?? 'website';
        $canonical = $seoProp['canonical'] ?? url()->current();
        $gscToken = trim((string) \App\Models\SiteSetting::get('google_search_console_verification', ''));
        $gaRaw = trim((string) \App\Models\SiteSetting::get('google_analytics_id', ''));
        $gaId = preg_match('/^G-[A-Za-z0-9-]+$/', $gaRaw) ? $gaRaw : '';
        $gtmRaw = trim((string) \App\Models\SiteSetting::get('google_tag_manager_id', ''));
        $gtmId = preg_match('/^GTM-[A-Za-z0-9]+$/', $gtmRaw) ? $gtmRaw : '';
        $fbRaw = trim((string) \App\Models\SiteSetting::get('facebook_pixel_id', ''));
        $fbPixelId = preg_match('/^\d{5,25}$/', $fbRaw) ? $fbRaw : '';
    @endphp
    <title inertia>{{ $siteTitle }}</title>
    <meta name="description" content="{{ $siteDesc }}">
    <meta name="keywords" content="{{ $siteKeywords }}">
    <meta name="robots" content="index, follow">
    <link rel="canonical" href="{{ $canonical }}">

    @if($gscToken)
        <meta name="google-site-verification" content="{{ $gscToken }}">
    @endif

    <!-- Open Graph / Social Sharing -->
    <meta property="og:type" content="{{ $ogType }}">
    <meta property="og:title" content="{{ $ogTitle }}">
    <meta property="og:description" content="{{ $ogDesc }}">
    <meta property="og:url" content="{{ $canonical }}">
    <meta property="og:site_name" content="{{ $brandName }}">
    @if($ogImage)
        <meta property="og:image" content="{{ str_starts_with($ogImage, 'http') ? $ogImage : url($ogImage) }}">
    @endif
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="{{ $ogTitle }}">
    <meta name="twitter:description" content="{{ $ogDesc }}">

    @if($favicon)
        <link rel="icon" href="{{ $favicon }}">
    @endif
    @if($brandLogo)
        <link rel="preload" as="image" href="{{ $brandLogo }}" fetchpriority="high">
    @endif
    @if(file_exists(public_path('build/manifest.json')))
        <link rel="preload" as="font" type="font/woff2" crossorigin href="{{ \Illuminate\Support\Facades\Vite::asset('node_modules/@fontsource/noto-sans-bengali/files/noto-sans-bengali-bengali-400-normal.woff2') }}">
        <link rel="preload" as="font" type="font/woff2" crossorigin href="{{ \Illuminate\Support\Facades\Vite::asset('node_modules/@fontsource/noto-sans-bengali/files/noto-sans-bengali-bengali-700-normal.woff2') }}">
    @endif

    <!-- Schema.org Structured Data -->
    @if(($page['component'] ?? '') === 'GuideShow' && !empty($page['props']['guide']))
        @php
            $g = $page['props']['guide'];
            $gFaqs = json_decode($g['faq_json'] ?? '[]', true) ?: [];
        @endphp
        <script type="application/ld+json">
        {!! json_encode([
            '@context' => 'https://schema.org',
            '@type' => 'Article',
            'headline' => $g['title'] ?? $siteTitle,
            'description' => $siteDesc,
            'image' => $ogImage ? (str_starts_with($ogImage, 'http') ? $ogImage : url($ogImage)) : null,
            'datePublished' => $seoProp['published_at'] ?? null,
            'dateModified' => $seoProp['updated_at'] ?? null,
            'publisher' => ['@type' => 'Organization', 'name' => $brandName],
            'mainEntityOfPage' => $canonical,
        ], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) !!}
        </script>
        <script type="application/ld+json">
        {!! json_encode([
            '@context' => 'https://schema.org',
            '@type' => 'BreadcrumbList',
            'itemListElement' => [
                ['@type' => 'ListItem', 'position' => 1, 'name' => 'হোম', 'item' => url('/')],
                ['@type' => 'ListItem', 'position' => 2, 'name' => 'গাইড', 'item' => url('/guide')],
                ['@type' => 'ListItem', 'position' => 3, 'name' => $g['title'] ?? '', 'item' => $canonical],
            ],
        ], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) !!}
        </script>
        @if(count($gFaqs) > 0)
            <script type="application/ld+json">
            {!! json_encode([
                '@context' => 'https://schema.org',
                '@type' => 'FAQPage',
                'mainEntity' => array_map(fn ($f) => [
                    '@type' => 'Question',
                    'name' => $f['q'] ?? '',
                    'acceptedAnswer' => ['@type' => 'Answer', 'text' => $f['a'] ?? ''],
                ], array_values(array_filter($gFaqs, fn ($f) => !empty($f['q'])))),
            ], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) !!}
            </script>
        @endif
    @else
        <script type="application/ld+json">
        {!! json_encode([
            '@context' => 'https://schema.org',
            '@type' => 'SoftwareApplication',
            'name' => $brandName,
            'applicationCategory' => 'EducationalApplication',
            'operatingSystem' => 'Web',
            'description' => $siteDesc,
            'url' => url('/'),
            'offers' => [
                '@type' => 'Offer',
                'price' => '2000',
                'priceCurrency' => 'BDT',
            ],
        ], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) !!}
        </script>
        @php
            $homeFaqs = json_decode(\App\Models\SiteSetting::get('faqs_json', '[]'), true) ?: [];
        @endphp
        @if(($page['component'] ?? '') === 'Home' && count($homeFaqs) > 0)
            <script type="application/ld+json">
            {!! json_encode([
                '@context' => 'https://schema.org',
                '@type' => 'FAQPage',
                'mainEntity' => array_map(fn ($f) => [
                    '@type' => 'Question',
                    'name' => $f['q_bn'] ?? $f['q'] ?? '',
                    'acceptedAnswer' => ['@type' => 'Answer', 'text' => $f['a_bn'] ?? $f['a'] ?? ''],
                ], array_values(array_filter($homeFaqs, fn ($f) => !empty($f['q_bn'] ?? $f['q'])))),
            ], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) !!}
            </script>
        @endif
    @endif

    @if($gtmId)
        <!-- Google Tag Manager -->
        <script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','{{ $gtmId }}');</script>
    @endif

    @if($gaId)
        <!-- Google Analytics 4 -->
        <script async src="https://www.googletagmanager.com/gtag/js?id={{ $gaId }}"></script>
        <script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','{{ $gaId }}');</script>
    @endif

    @if($fbPixelId)
        <!-- Meta / Facebook Pixel -->
        <script>!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','{{ $fbPixelId }}');fbq('track','PageView');</script>
    @endif

    @viteReactRefresh
    @vite(['resources/css/app.css', 'resources/js/app.jsx'])
    @inertiaHead
</head>
<body class="font-sans antialiased bg-slate-50 text-slate-900">
    @if($gtmId)
        <noscript><iframe src="https://www.googletagmanager.com/ns.html?id={{ $gtmId }}" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
    @endif
    @inertia
</body>
</html>
