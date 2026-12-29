import React, { useState } from 'react';
import { Head, router, usePage } from '@inertiajs/react';
import {
    GraduationCap,
    Phone,
    MessageCircle,
    ExternalLink,
    CheckCircle2,
    Sparkles,
    CalendarClock,
    Fingerprint,
    CreditCard,
    FileSpreadsheet,
    Landmark,
    Cloud,
    Globe,
    ShieldCheck,
    ChevronDown,
    Menu,
    X,
    Send,
    Star,
    Mail,
    MapPin,
    ArrowRight,
    Play,
    Rocket,
    CalendarCheck,
    Users,
    Zap,
} from 'lucide-react';

const ICON_MAP = {
    CalendarClock,
    Fingerprint,
    CreditCard,
    FileSpreadsheet,
    Landmark,
    Sparkles,
    Cloud,
    Globe,
    ShieldCheck,
    GraduationCap,
};

const FEATURE_GRADIENTS = [
    'from-indigo-500 to-violet-600',
    'from-emerald-500 to-teal-600',
    'from-amber-500 to-orange-600',
    'from-sky-500 to-blue-600',
    'from-rose-500 to-pink-600',
    'from-purple-500 to-fuchsia-600',
    'from-cyan-500 to-indigo-600',
    'from-teal-500 to-emerald-600',
];

const safeJson = (raw, fallback = []) => {
    try {
        const parsed = JSON.parse(raw || '[]');
        return Array.isArray(parsed) ? parsed : fallback;
    } catch {
        return fallback;
    }
};

const extractYoutubeId = (url) => {
    if (!url) return null;
    const match = String(url).match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{6,})/);
    return match ? match[1] : null;
};

export default function Home({ settings = {} }) {
    const { flash = {}, errors = {} } = usePage().props;
    const [lang, setLang] = useState('bn');
    const [mobileMenu, setMobileMenu] = useState(false);
    const [openFaq, setOpenFaq] = useState(0);
    const [activeShowcase, setActiveShowcase] = useState(0);
    const [bookModalOpen, setBookModalOpen] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [submittedSuccess, setSubmittedSuccess] = useState(false);

    const tr = (bn, en) => (lang === 'en' ? (en || bn) : (bn || en));

    const brandName = settings.brand_name || 'EduSheba';
    const primaryColor = settings.primary_color || '#4f46e5';
    const accentColor = settings.accent_color || '#0d9488';
    const demoUrl = settings.demo_url || '#contact';
    const whatsappClean = String(settings.whatsapp_number || '8801700000000').replace(/[^\d]/g, '');
    const whatsappUrl = `https://wa.me/${whatsappClean}?text=${encodeURIComponent(settings.whatsapp_default_msg || `Hello ${brandName}`)}`;
    const phoneHref = `tel:${String(settings.contact_phone || '').replace(/\s+/g, '')}`;
    const youtubeId = extractYoutubeId(settings.youtube_video_url);
    const mainVideoFile = settings.main_video_file || '';
    const hasMainVideo = Boolean(youtubeId || mainVideoFile);
    const autoplayParam = settings.video_autoplay === '0' ? '0' : '1';

    const stats = safeJson(settings.stats_json, []);
    const features = safeJson(settings.features_json, []);
    const plans = safeJson(settings.plans_json, []);
    const faqs = safeJson(settings.faqs_json, []);
    const testimonials = safeJson(settings.testimonials_json, []);
    const extraVideos = safeJson(settings.extra_videos_json, []);
    const demos = (() => {
        const parsed = safeJson(settings.demos_json, []);
        if (parsed.length > 0) return parsed;
        if (settings.demo_url && settings.demo_url !== '#contact') {
            return [{
                title_bn: 'ডেমো ১ — মডার্ন একাডেমিক থিম',
                title_en: 'Demo 1 — Modern Academic Theme',
                tag_bn: 'স্কুল ও কলেজ',
                tag_en: 'School & College',
                desc_bn: 'অ্যাডমিন, টিচার, স্টুডেন্ট প্যানেল ও অনলাইন ভর্তি পোর্টালসহ সম্পূর্ণ সিস্টেম।',
                desc_en: 'Complete system with Admin, Teacher, Student portals & Online Admission.',
                url: settings.demo_url,
                image_url: '',
            }];
        }
        return [];
    })();
    const hasDemosSection = settings.show_demos !== '0' && demos.length > 0;
    const demoSectionHref = hasDemosSection ? '#demos' : demoUrl;

    const showcaseTabs = [
        {
            title: tr('অটো রুটিন', 'Auto Routine'),
            badge: tr('০% কনফ্লিক্ট', '0% Conflict'),
            headline: tr('১ ক্লিকেই সম্পূর্ণ প্রতিষ্ঠানের ক্লাস ও টিফিন রুটিন', '1-Click Conflict-Free Class & Tiffin Routine'),
            desc: tr('শিক্ষক, শাখা, শিফট ও রুম অনুযায়ী স্বয়ংক্রিয় পিরিয়ড বণ্টন, ড্র্যাগ-ড্রপ এডিট এবং লক সিস্টেম।', 'Automatic period scheduling by teacher, section, shift & room with drag-drop editing and period locking.'),
            metrics: [
                { label: tr('রুটিন জেনারেশন', 'Generation'), val: '1.2 Sec' },
                { label: tr('টিচার-রুম কনফ্লিক্ট', 'Conflicts'), val: '0' },
                { label: tr('ডিজিটাল পোর্টাল', 'Portal Sync'), val: 'Live' },
            ],
            color: 'from-indigo-600 to-violet-600',
        },
        {
            title: tr('ZKTeco ও SMS হাজিরা', 'ZKTeco & SMS'),
            badge: tr('রিয়েল-টাইম ক্লাউড', 'Real-time Cloud'),
            headline: tr('বায়োমেট্রিক পাঞ্চ হওয়ার সাথে সাথে অভিভাবকের ফোনে SMS', 'Instant Guardian SMS on Every Biometric Punch'),
            desc: tr('ZKTeco ADMS ক্লাউড কানেকশন, মোবাইল কিয়স্ক সিমুলেটর এবং শিক্ষক-স্টাফদের WiFi IP হাজিরা।', 'Direct ZKTeco ADMS cloud push, mobile kiosk simulator, and WiFi IP locked staff self-attendance.'),
            metrics: [
                { label: tr('Check-In / Out', 'Check-In / Out'), val: 'Auto' },
                { label: tr('অভিভাবক এলার্ট', 'SMS Alert'), val: '< 3 Sec' },
                { label: tr('সিমুলেটর সাপোর্ট', 'Simulator'), val: 'Built-in' },
            ],
            color: 'from-emerald-600 to-teal-600',
        },
        {
            title: tr('অনলাইন ফি ও ভর্তি', 'Online Fees'),
            badge: tr('৫টি গেটওয়ে', '5 BD Gateways'),
            headline: tr('bKash, SSLCommerz, shurjoPay, aamarPay ও EPS পেমেন্ট', 'Accept Fees Online via All Major BD Gateways'),
            desc: tr('অনলাইন ভর্তি ফরম পূরণ করে পেমেন্ট করলেই স্বয়ংক্রিয় রোল ও ভর্তি নিশ্চিত; সাথে স্টুডেন্ট পোর্টাল ফি পরিশোধ।', 'Instant student roll generation on verified admission payment plus student dashboard due payment.'),
            metrics: [
                { label: tr('পেমেন্ট গেটওয়ে', 'Gateways'), val: '5 Active' },
                { label: tr('সার্ভিস চার্জ', 'Service Fee'), val: 'Optional %' },
                { label: tr('ডিজিটাল রসিদ', 'Receipts'), val: 'Instant' },
            ],
            color: 'from-amber-500 to-orange-600',
        },
        {
            title: tr('এআই ও Google ব্যাকআপ', 'AI & Cloud Backup'),
            badge: tr('১০০% নিরাপদ', '100% Secure'),
            headline: tr('এআই প্রশ্ন তৈরি ও Google Drive-এ অটোমেটিক ফুল ব্যাকআপ', 'AI Question Builder & Scheduled Google Drive Backup'),
            desc: tr('অধ্যায় অনুযায়ী প্রশ্নপত্র তৈরি এবং প্রতিদিন নির্ধারিত সময়ে ছবিসহ সম্পূর্ণ ডাটাবেজ ব্যাকআপ।', 'Generate syllabus-aligned questions and auto-sync full database + media to Google Drive.'),
            metrics: [
                { label: tr('ডাটাবেজ', 'Database'), val: 'Dedicated' },
                { label: tr('ক্লাউড সিঙ্ক', 'Cloud Sync'), val: 'Google Drive' },
                { label: tr('রিস্টোর', 'Restore'), val: '1-Click ZIP' },
            ],
            color: 'from-sky-600 to-indigo-600',
        },
    ];

    const [leadForm, setLeadForm] = useState({
        name: '',
        institution_name: '',
        phone: '',
        email: '',
        student_count: '',
        plan_interest: '',
        message: '',
    });

    const handleLeadSubmit = (e) => {
        e.preventDefault();
        setSubmitting(true);
        router.post('/lead', leadForm, {
            preserveScroll: true,
            onSuccess: () => {
                setSubmittedSuccess(true);
                setBookModalOpen(false);
                setLeadForm({
                    name: '',
                    institution_name: '',
                    phone: '',
                    email: '',
                    student_count: '',
                    plan_interest: '',
                    message: '',
                });
            },
            onFinish: () => setSubmitting(false),
        });
    };

    const openBooking = (planName = '') => {
        if (planName) {
            const low = String(planName).toLowerCase();
            const normalized = /year|annual|বাৎসরিক/.test(low)
                ? 'Yearly'
                : /month|standard|মাসিক/.test(low)
                    ? 'Monthly'
                    : '';
            setLeadForm((prev) => ({ ...prev, plan_interest: normalized }));
        }
        setBookModalOpen(true);
    };

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900 overflow-x-hidden">
            <Head title={settings.seo_title || `${brandName} — ${tr(settings.brand_tagline_bn, settings.brand_tagline_en)}`} />

            {/* Sticky Navbar — NO Login button */}
            <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
                <div className="container mx-auto px-3 sm:px-4 max-w-7xl h-16 flex items-center justify-between gap-2">
                    <a href="#" className="flex items-center gap-2 min-w-0 shrink-0">
                        {settings.brand_logo ? (
                            <img
                                src={settings.brand_logo}
                                alt={brandName}
                                className="h-11 sm:h-13 w-auto max-w-[170px] sm:max-w-[230px] object-contain"
                            />
                        ) : (
                            <>
                                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl text-white flex items-center justify-center shrink-0 shadow-xs" style={{ backgroundColor: primaryColor }}>
                                    <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5" />
                                </div>
                                <div className="min-w-0">
                                    <span className="font-black text-base sm:text-lg tracking-tight text-slate-900 block leading-none truncate">{brandName}</span>
                                    <span className="text-[10px] font-bold text-slate-500 hidden sm:block truncate max-w-[220px]">
                                        {tr(settings.brand_tagline_bn, settings.brand_tagline_en)}
                                    </span>
                                </div>
                            </>
                        )}
                    </a>

                    <nav className="hidden lg:flex items-center gap-4 text-base font-extrabold text-slate-800 whitespace-nowrap">
                        {settings.show_features !== '0' && <a href="#features" className="hover:text-indigo-600 transition">{tr('ফিচারসমূহ', 'Features')}</a>}
                        {hasDemosSection && <a href="#demos" className="hover:text-indigo-600 transition">{tr('ডেমো', 'Demos')}</a>}
                        {hasMainVideo && settings.show_video !== '0' && <a href="#video-tour" className="hover:text-indigo-600 transition">{tr('ভিডিও ডেমো', 'Video Tour')}</a>}
                        {settings.show_pricing !== '0' && <a href="#pricing" className="hover:text-indigo-600 transition">{tr('প্যাকেজ', 'Pricing')}</a>}
                        {settings.show_testimonials !== '0' && <a href="#reviews" className="hover:text-indigo-600 transition">{tr('রিভিউ', 'Reviews')}</a>}
                        {settings.show_faq !== '0' && <a href="#faq" className="hover:text-indigo-600 transition">{tr('প্রশ্নোত্তর', 'FAQ')}</a>}
                    </nav>

                    <div className="flex items-center gap-1 shrink-0">
                        <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noreferrer"
                            title="WhatsApp"
                            className="inline-flex items-center gap-1 p-1.5 sm:px-2.5 sm:py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-[13px] font-extrabold shadow-xs transition"
                        >
                            <MessageCircle className="w-4 h-4 shrink-0" />
                            <span className="hidden md:inline">WhatsApp</span>
                        </a>
                        {settings.contact_phone && (
                            <a
                                href={phoneHref}
                                title={settings.contact_phone}
                                className="inline-flex items-center gap-1 p-1.5 sm:px-2 sm:py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-900 transition"
                            >
                                <Phone className="w-4 h-4 text-indigo-600 shrink-0" />
                                <span className="hidden md:inline text-[15px] font-black tracking-tight tabular-nums whitespace-nowrap leading-none">{settings.contact_phone}</span>
                            </a>
                        )}
                        <button
                            type="button"
                            onClick={() => setLang(lang === 'bn' ? 'en' : 'bn')}
                            className="px-2 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-[13px] font-extrabold text-slate-700 transition"
                        >
                            {lang === 'bn' ? 'EN' : 'বাংলা'}
                        </button>
                        <button
                            type="button"
                            onClick={() => openBooking()}
                            className="hidden xl:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-[13px] font-extrabold transition whitespace-nowrap"
                        >
                            <CalendarCheck className="w-4 h-4 shrink-0" />
                            <span>{tr('বুক ডেমো', 'Book Demo')}</span>
                        </button>
                        <a
                            href={demoSectionHref}
                            target={!hasDemosSection && demoSectionHref.startsWith('http') ? '_blank' : undefined}
                            rel={!hasDemosSection && demoSectionHref.startsWith('http') ? 'noreferrer' : undefined}
                            className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-xl text-white text-[13px] font-extrabold shadow-sm hover:opacity-95 transition whitespace-nowrap"
                            style={{ backgroundColor: primaryColor }}
                        >
                            <ExternalLink className="w-4 h-4 shrink-0" />
                            <span>{tr((settings.demo_btn_bn === 'লাইভ ডেমো দেখুন' ? 'ডেমো দেখুন' : settings.demo_btn_bn) || 'ডেমো দেখুন', (settings.demo_btn_en === 'View Live Demo' ? 'View Demo' : settings.demo_btn_en) || 'View Demo')}</span>
                        </a>
                        <button
                            type="button"
                            onClick={() => setMobileMenu(!mobileMenu)}
                            className="lg:hidden p-1.5 rounded-xl bg-slate-100 text-slate-700"
                        >
                            {mobileMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </button>
                    </div>
                </div>

                {mobileMenu && (
                    <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-2 text-sm font-bold text-slate-700">
                        {settings.show_features !== '0' && <a href="#features" onClick={() => setMobileMenu(false)} className="block py-1.5">{tr('ফিচারসমূহ', 'Features')}</a>}
                        {hasDemosSection && <a href="#demos" onClick={() => setMobileMenu(false)} className="block py-1.5">{tr('ডেমো', 'Demos')}</a>}
                        {youtubeId && settings.show_video !== '0' && <a href="#video-tour" onClick={() => setMobileMenu(false)} className="block py-1.5">{tr('ভিডিও ডেমো', 'Video Tour')}</a>}
                        {settings.show_pricing !== '0' && <a href="#pricing" onClick={() => setMobileMenu(false)} className="block py-1.5">{tr('প্যাকেজ', 'Pricing')}</a>}
                        {settings.show_faq !== '0' && <a href="#faq" onClick={() => setMobileMenu(false)} className="block py-1.5">{tr('প্রশ্নোত্তর', 'FAQ')}</a>}
                        <button type="button" onClick={() => { setMobileMenu(false); openBooking(); }} className="block w-full text-left py-1.5 text-indigo-600">{tr('বুক ডেমো', 'Book Demo')}</button>
                    </div>
                )}
            </header>

            {/* Colorful Animated Hero Section */}
            <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-violet-950 text-white py-14 sm:py-20">
                {/* Ambient Glowing Blobs */}
                <div className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-indigo-500/25 blur-3xl animate-pulse" />
                <div className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-teal-400/20 blur-3xl animate-pulse" />

                <div className="container mx-auto px-4 max-w-7xl relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                    <div className="lg:col-span-6 space-y-5 text-center lg:text-left">
                        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-indigo-200 text-xs font-bold backdrop-blur-xs">
                            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                            <span>{tr(settings.hero_badge_bn, settings.hero_badge_en)}</span>
                        </span>
                        <h1 className="text-3xl sm:text-5xl font-black leading-tight tracking-tight bg-gradient-to-r from-white via-indigo-100 to-teal-200 bg-clip-text text-transparent">
                            {tr(settings.hero_title_bn, settings.hero_title_en)}
                        </h1>
                        <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                            {tr(settings.hero_subtitle_bn, settings.hero_subtitle_en)}
                        </p>

                        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
                            <a
                                href={demoSectionHref}
                                target={!hasDemosSection && demoSectionHref.startsWith('http') ? '_blank' : undefined}
                                rel={!hasDemosSection && demoSectionHref.startsWith('http') ? 'noreferrer' : undefined}
                                className="px-6 py-3.5 rounded-2xl text-white font-extrabold text-sm shadow-lg shadow-indigo-950/50 flex items-center gap-2 hover:scale-[1.03] transition"
                                style={{ backgroundColor: primaryColor }}
                            >
                                <ExternalLink className="w-4 h-4" />
                                <span>{tr((settings.demo_btn_bn === 'লাইভ ডেমো দেখুন' ? 'ডেমো দেখুন' : settings.demo_btn_bn) || 'ডেমো দেখুন', (settings.demo_btn_en === 'View Live Demo' ? 'View Demo' : settings.demo_btn_en) || 'View Demo')}</span>
                            </a>
                            <button
                                type="button"
                                onClick={() => openBooking()}
                                className="px-5 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-white font-extrabold text-sm shadow-lg flex items-center gap-2 hover:scale-[1.03] transition"
                            >
                                <Rocket className="w-4 h-4" />
                                <span>{tr('ডেমো বুক করুন / অর্ডার দিন', 'Book Demo / Get Started')}</span>
                            </button>
                            <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="px-5 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-sm shadow-lg flex items-center gap-2 transition"
                            >
                                <MessageCircle className="w-4 h-4" />
                                <span>WhatsApp</span>
                            </a>
                        </div>
                    </div>

                    {/* Right Side: Interactive Graphical Showcase OR Video / Hero Image */}
                    <div className="lg:col-span-6">
                        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-4 sm:p-6 shadow-2xl space-y-4">
                            {/* Interactive Module Tabs */}
                            <div className="flex flex-wrap gap-1.5 pb-3 border-b border-white/10">
                                {showcaseTabs.map((t, i) => (
                                    <button
                                        key={i}
                                        type="button"
                                        onClick={() => setActiveShowcase(i)}
                                        className={`px-3 py-1.5 rounded-xl text-[11px] font-extrabold transition ${activeShowcase === i
                                            ? 'bg-white text-slate-900 shadow-sm'
                                            : 'bg-white/10 text-indigo-100 hover:bg-white/20'
                                            }`}
                                    >
                                        {t.title}
                                    </button>
                                ))}
                            </div>

                            {(() => {
                                const current = showcaseTabs[activeShowcase];
                                return (
                                    <div className="space-y-4">
                                        <div className={`rounded-2xl p-4 sm:p-5 bg-gradient-to-br ${current.color} shadow-lg space-y-2 transition-all duration-300`}>
                                            <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/20 text-white font-bold text-[10px]">
                                                {current.badge}
                                            </span>
                                            <h3 className="text-base sm:text-lg font-black text-white leading-snug">{current.headline}</h3>
                                            <p className="text-xs text-white/90 leading-relaxed">{current.desc}</p>
                                        </div>

                                        <div className="grid grid-cols-3 gap-2.5 text-center">
                                            {current.metrics.map((m, mi) => (
                                                <div key={mi} className="p-3 rounded-2xl bg-white/10 border border-white/10">
                                                    <p className="text-sm sm:text-base font-black text-teal-300">{m.val}</p>
                                                    <p className="text-[10px] sm:text-[11px] font-bold text-slate-300 mt-0.5">{m.label}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                );
                            })()}
                        </div>
                    </div>
                </div>
            </section>

            {/* Live Demo Showcase Section */}
            {hasDemosSection && (
                <section id="demos" className="py-14 sm:py-20 bg-slate-100/70 border-y border-slate-200/70">
                    <div className="container mx-auto px-4 max-w-7xl">
                        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
                            <span className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 font-extrabold text-xs">
                                {tr('লাইভ ডেমো ও থিম গ্যালারি', 'Live Demos & Theme Gallery')}
                            </span>
                            <h2 className="text-2xl sm:text-4xl font-black text-slate-900">
                                {tr('আপনার পছন্দের থিম ও ডেমো ঘুরে দেখুন', 'Explore Our Live Themes & Demos')}
                            </h2>
                            <p className="text-xs sm:text-sm text-slate-500">
                                {tr('প্রতিটি ডেমোতে ক্লিক করে সরাসরি অ্যাডমিন, টিচার ও স্টুডেন্ট প্যানেল পরীক্ষা করে দেখতে পারবেন।', 'Click any demo below to explore the live Admin, Teacher & Student portals.')}
                            </p>
                        </div>

                        <div className={`grid gap-6 ${demos.length === 1 ? 'max-w-xl mx-auto grid-cols-1' : demos.length === 2 ? 'max-w-4xl mx-auto grid-cols-1 md:grid-cols-2' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'}`}>
                            {demos.map((dm, idx) => {
                                const href = dm.url || '#contact';
                                const isExternal = href.startsWith('http');
                                return (
                                    <a
                                        key={idx}
                                        href={href}
                                        target={isExternal ? '_blank' : undefined}
                                        rel={isExternal ? 'noreferrer' : undefined}
                                        className="group bg-white rounded-3xl border border-slate-200/90 shadow-xs hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 overflow-hidden flex flex-col"
                                    >
                                        <div className="bg-slate-900 px-3.5 py-2 flex items-center justify-between border-b border-slate-800">
                                            <div className="flex items-center gap-1.5">
                                                <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                                                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                                                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                                            </div>
                                            <span className="text-[10px] font-mono text-slate-400 truncate max-w-[200px]">
                                                {dm.url ? dm.url.replace(/^https?:\/\//, '') : 'demo.eduseba.site'}
                                            </span>
                                            <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-white transition" />
                                        </div>

                                        <div className="aspect-video bg-gradient-to-br from-slate-100 to-indigo-50 overflow-hidden relative">
                                            {dm.image_url ? (
                                                <img
                                                    src={dm.image_url}
                                                    alt={tr(dm.title_bn, dm.title_en)}
                                                    loading="lazy"
                                                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                                                />
                                            ) : (
                                                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center space-y-2 bg-gradient-to-br from-indigo-950 via-slate-900 to-teal-950 text-white">
                                                    <GraduationCap className="w-10 h-10 text-teal-300" />
                                                    <span className="font-black text-base">{tr(dm.title_bn, dm.title_en)}</span>
                                                    <span className="text-[11px] text-slate-300">{tr('স্ক্রিনশট অ্যাডমিন থেকে যোগ করুন', 'Upload preview in Admin')}</span>
                                                </div>
                                            )}
                                            {(dm.tag_bn || dm.tag_en) && (
                                                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-900/80 backdrop-blur-xs text-white text-[10px] font-extrabold">
                                                    {tr(dm.tag_bn, dm.tag_en)}
                                                </span>
                                            )}
                                        </div>

                                        <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                                            <div>
                                                <h3 className="font-extrabold text-base text-slate-900 group-hover:text-indigo-600 transition">
                                                    {tr(dm.title_bn, dm.title_en)}
                                                </h3>
                                                {(dm.desc_bn || dm.desc_en) && (
                                                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                                                        {tr(dm.desc_bn, dm.desc_en)}
                                                    </p>
                                                )}
                                            </div>
                                            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-extrabold" style={{ color: primaryColor }}>
                                                <span>{tr('লাইভ ডেমো দেখুন', 'Open Live Demo')}</span>
                                                <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                                            </div>
                                        </div>
                                    </a>
                                );
                            })}
                        </div>
                    </div>
                </section>
            )}

            {/* Stats Strip */}
            {stats.length > 0 && (
                <section className="container mx-auto px-4 max-w-6xl -mt-8 relative z-10">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                        {stats.map((s, idx) => (
                            <div
                                key={idx}
                                className="bg-white hover:bg-gradient-to-br hover:from-indigo-600 hover:to-violet-600 group rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-md/30 text-center transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
                            >
                                <p className="text-2xl sm:text-3xl font-black text-indigo-600 group-hover:text-white transition-colors">{s.value}</p>
                                <p className="text-xs sm:text-sm font-bold text-slate-700 group-hover:text-white/90 mt-1 transition-colors">{tr(s.label_bn, s.label_en)}</p>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Embedded Auto-Play YouTube OR Uploaded Video Walkthrough + Extra Videos */}
            {(hasMainVideo || extraVideos.length > 0) && settings.show_video !== '0' && (
                <section id="video-tour" className="py-12 sm:py-16 container mx-auto px-4 max-w-6xl space-y-8">
                    {hasMainVideo && (
                        <div className="bg-gradient-to-br from-indigo-50 via-white to-teal-50 rounded-3xl p-5 sm:p-8 border border-indigo-100 shadow-xl space-y-6">
                            <div className="text-center max-w-2xl mx-auto space-y-2">
                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 text-rose-700 font-extrabold text-xs">
                                    <Play className="w-3.5 h-3.5 fill-current" />
                                    <span>{tr('সফটওয়্যার ভিডিও প্রেজেন্টেশন (২–৩ মিনিট)', 'Product Overview Video')}</span>
                                </span>
                                <h2 className="text-xl sm:text-3xl font-black text-slate-900">
                                    {tr(settings.video_title_bn, settings.video_title_en)}
                                </h2>
                                <p className="text-xs sm:text-sm text-slate-600">
                                    {tr(settings.video_subtitle_bn, settings.video_subtitle_en)}
                                </p>
                            </div>

                            <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-slate-900">
                                {youtubeId ? (
                                    <iframe
                                        className="w-full h-full"
                                        src={`https://www.youtube.com/embed/${youtubeId}?autoplay=${autoplayParam}&mute=1&rel=0&modestbranding=1`}
                                        title={`${brandName} Video Presentation`}
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                        allowFullScreen
                                    />
                                ) : (
                                    <video
                                        src={mainVideoFile}
                                        controls
                                        autoPlay={autoplayParam === '1'}
                                        muted={autoplayParam === '1'}
                                        playsInline
                                        className="w-full h-full object-cover"
                                    />
                                )}
                            </div>
                        </div>
                    )}

                    {extraVideos.length > 0 && (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                            {extraVideos.map((v, idx) => {
                                const yt = extractYoutubeId(v.youtube_url);
                                if (!yt && !v.video_url) return null;
                                return (
                                    <div key={idx} className="bg-white rounded-3xl p-4 border border-slate-200 shadow-sm space-y-3">
                                        <div className="aspect-video rounded-2xl overflow-hidden bg-slate-900">
                                            {yt ? (
                                                <iframe className="w-full h-full" src={`https://www.youtube.com/embed/${yt}?rel=0`} title={v.title_bn} allowFullScreen />
                                            ) : (
                                                <video src={v.video_url} controls className="w-full h-full object-cover" />
                                            )}
                                        </div>
                                        <h3 className="font-extrabold text-sm text-slate-900 px-1">{tr(v.title_bn, v.title_en)}</h3>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </section>
            )}

            {/* Features Section */}
            {settings.show_features !== '0' && features.length > 0 && (
                <section id="features" className="py-14 sm:py-20 container mx-auto px-4 max-w-7xl">
                    <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
                        <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 font-extrabold text-xs">
                            {tr('সকল প্রয়োজনীয় মডিউল', 'Complete Feature Suite')}
                        </span>
                        <h2 className="text-2xl sm:text-4xl font-black text-slate-900">
                            {tr(`কেন আপনার প্রতিষ্ঠানের জন্য ${brandName} সেরা?`, `Why Choose ${brandName}?`)}
                        </h2>
                        <p className="text-xs sm:text-sm text-slate-500">
                            {tr('ভর্তি থেকে শুরু করে রুটিন, হাজিরা, পরীক্ষা, হিসাব ও ওয়েবসাইট — সবকিছুই একসাথে।', 'From admission to routine, attendance, exams, accounts & website — everything in one place.')}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                        {features.map((f, idx) => {
                            const Icon = ICON_MAP[f.icon] || Sparkles;
                            const grad = FEATURE_GRADIENTS[idx % FEATURE_GRADIENTS.length];
                            return (
                                <div key={idx} className="group bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 space-y-3">
                                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${grad} text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform`}>
                                        <Icon className="w-5 h-5" />
                                    </div>
                                    <h3 className="font-extrabold text-base text-slate-900">{tr(f.title_bn, f.title_en)}</h3>
                                    <p className="text-xs text-slate-600 leading-relaxed">{tr(f.desc_bn, f.desc_en)}</p>
                                </div>
                            );
                        })}
                    </div>
                </section>
            )}

            {/* 3-Step Onboarding Banner */}
            <section className="py-12 bg-gradient-to-r from-indigo-600 via-violet-600 to-teal-600 text-white">
                <div className="container mx-auto px-4 max-w-6xl">
                    <div className="text-center mb-8">
                        <h2 className="text-xl sm:text-3xl font-black">{tr('মাত্র ৩টি ধাপে আপনার প্রতিষ্ঠান ডিজিটাল করুন', 'Go Digital in Just 3 Simple Steps')}</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-center">
                        {[
                            { icon: Zap, step: '01', t: tr('ডেমো দেখুন ও বুক করুন', 'View & Book Demo'), d: tr('লাইভ ডেমো দেখে অথবা ফর্ম পূরণ করে আপনার চাহিদা জানান।', 'Explore the live demo or submit your institution details.') },
                            { icon: Users, step: '02', t: tr('আলাদা ডাটাবেজ ও সেটআপ', 'Dedicated Setup'), d: tr('আপনার প্রতিষ্ঠানের ডোমেইন ও আলাদা ডাটাবেজে সিস্টেম সেটআপ হবে।', 'We deploy on your domain with a dedicated isolated database.') },
                            { icon: Rocket, step: '03', t: tr('২৪ ঘণ্টায় লাইভ চালু', 'Launch in 24 Hours'), d: tr('স্টাফ ট্রেনিং ও ২৪/৭ সাপোর্টসহ সাথে সাথেই ব্যবহার শুরু করুন।', 'Start operating immediately with training & 24/7 support.') },
                        ].map((st, idx) => {
                            const Icon = st.icon;
                            return (
                                <div key={idx} className="bg-white/10 backdrop-blur-xs border border-white/20 rounded-3xl p-6 space-y-2.5">
                                    <div className="w-11 h-11 mx-auto rounded-2xl bg-white/20 flex items-center justify-center font-black">
                                        <Icon className="w-5 h-5" />
                                    </div>
                                    <span className="text-[11px] font-mono font-bold text-amber-300">STEP {st.step}</span>
                                    <h3 className="text-base font-extrabold">{st.t}</h3>
                                    <p className="text-xs text-white/85">{st.d}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Live Demo Showcase Section */}
            {hasDemosSection && (
                <section id="demos" className="py-14 sm:py-20 bg-slate-100/70 border-y border-slate-200/70">
                    <div className="container mx-auto px-4 max-w-7xl">
                        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
                            <span className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 font-extrabold text-xs">
                                {tr('লাইভ ডেমো ও থিম গ্যালারি', 'Live Demos & Theme Gallery')}
                            </span>
                            <h2 className="text-2xl sm:text-4xl font-black text-slate-900">
                                {tr('আপনার পছন্দের থিম ও ডেমো ঘুরে দেখুন', 'Explore Our Live Themes & Demos')}
                            </h2>
                            <p className="text-xs sm:text-sm text-slate-500">
                                {tr('প্রতিটি ডেমোতে ক্লিক করে সরাসরি অ্যাডমিন, টিচার ও স্টুডেন্ট প্যানেল পরীক্ষা করে দেখতে পারবেন।', 'Click any demo below to explore the live Admin, Teacher & Student portals.')}
                            </p>
                        </div>

                        <div className={`grid gap-6 ${demos.length === 1 ? 'max-w-xl mx-auto grid-cols-1' : demos.length === 2 ? 'max-w-4xl mx-auto grid-cols-1 md:grid-cols-2' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'}`}>
                            {demos.map((dm, idx) => {
                                const href = dm.url || '#contact';
                                const isExternal = href.startsWith('http');
                                return (
                                    <a
                                        key={idx}
                                        href={href}
                                        target={isExternal ? '_blank' : undefined}
                                        rel={isExternal ? 'noreferrer' : undefined}
                                        className="group bg-white rounded-3xl border border-slate-200/90 shadow-xs hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 overflow-hidden flex flex-col"
                                    >
                                        <div className="bg-slate-900 px-3.5 py-2 flex items-center justify-between border-b border-slate-800">
                                            <div className="flex items-center gap-1.5">
                                                <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                                                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                                                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                                            </div>
                                            <span className="text-[10px] font-mono text-slate-400 truncate max-w-[200px]">
                                                {dm.url ? dm.url.replace(/^https?:\/\//, '') : 'demo.eduseba.site'}
                                            </span>
                                            <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-white transition" />
                                        </div>

                                        <div className="aspect-video bg-gradient-to-br from-slate-100 to-indigo-50 overflow-hidden relative">
                                            {dm.image_url ? (
                                                <img
                                                    src={dm.image_url}
                                                    alt={tr(dm.title_bn, dm.title_en)}
                                                    loading="lazy"
                                                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                                                />
                                            ) : (
                                                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center space-y-2 bg-gradient-to-br from-indigo-950 via-slate-900 to-teal-950 text-white">
                                                    <GraduationCap className="w-10 h-10 text-teal-300" />
                                                    <span className="font-black text-base">{tr(dm.title_bn, dm.title_en)}</span>
                                                    <span className="text-[11px] text-slate-300">{tr('স্ক্রিনশট অ্যাডমিন থেকে যোগ করুন', 'Upload preview in Admin')}</span>
                                                </div>
                                            )}
                                            {(dm.tag_bn || dm.tag_en) && (
                                                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-900/80 backdrop-blur-xs text-white text-[10px] font-extrabold">
                                                    {tr(dm.tag_bn, dm.tag_en)}
                                                </span>
                                            )}
                                        </div>

                                        <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                                            <div>
                                                <h3 className="font-extrabold text-base text-slate-900 group-hover:text-indigo-600 transition">
                                                    {tr(dm.title_bn, dm.title_en)}
                                                </h3>
                                                {(dm.desc_bn || dm.desc_en) && (
                                                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                                                        {tr(dm.desc_bn, dm.desc_en)}
                                                    </p>
                                                )}
                                            </div>
                                            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-extrabold" style={{ color: primaryColor }}>
                                                <span>{tr('লাইভ ডেমো দেখুন', 'Open Live Demo')}</span>
                                                <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                                            </div>
                                        </div>
                                    </a>
                                );
                            })}
                        </div>
                    </div>
                </section>
            )}

            {/* Pricing Section */}
            {settings.show_pricing !== '0' && plans.length > 0 && (
                <section id="pricing" className="py-14 sm:py-20 bg-white border-b border-slate-200/80">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
                            <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 font-extrabold text-xs">
                                {tr('সাশ্রয়ী প্যাকেজসমূহ', 'Transparent Pricing')}
                            </span>
                            <h2 className="text-2xl sm:text-4xl font-black text-slate-900">
                                {tr('প্রতিষ্ঠানের জন্য সহজ ও সাশ্রয়ী প্ল্যান', 'Simple Plans for Every Institution')}
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {plans.map((p, idx) => {
                                const list = lang === 'en' ? (p.features_en || p.features_bn || []) : (p.features_bn || p.features_en || []);
                                return (
                                    <div
                                        key={idx}
                                        className={`rounded-3xl p-6 sm:p-7 border flex flex-col justify-between transition ${p.highlighted
                                            ? 'bg-slate-900 text-white border-indigo-500 shadow-xl md:scale-[1.02]'
                                            : 'bg-slate-50 text-slate-900 border-slate-200'
                                            }`}
                                    >
                                        <div className="space-y-4">
                                            <div className="flex items-center justify-between gap-2">
                                                <h3 className="font-extrabold text-lg">{tr(p.name_bn, p.name_en)}</h3>
                                                {(p.badge_bn || p.badge_en) && (
                                                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-indigo-600 text-white">
                                                        {tr(p.badge_bn, p.badge_en)}
                                                    </span>
                                                )}
                                            </div>
                                            <div>
                                                <span className="text-3xl font-black">{tr(p.price_bn, p.price_en)}</span>
                                                <span className={`text-xs ml-1.5 ${p.highlighted ? 'text-slate-300' : 'text-slate-500'}`}>
                                                    {tr(p.period_bn, p.period_en)}
                                                </span>
                                            </div>
                                            <ul className="space-y-2.5 pt-3 border-t border-slate-200/20 text-xs">
                                                {list.map((item, i) => (
                                                    <li key={i} className="flex items-start gap-2">
                                                        <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${p.highlighted ? 'text-emerald-400' : 'text-emerald-600'}`} />
                                                        <span>{item}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => openBooking(tr(p.name_bn, p.name_en))}
                                            className={`mt-6 w-full py-3 rounded-2xl font-extrabold text-xs transition ${p.highlighted
                                                ? 'bg-indigo-600 hover:bg-indigo-500 text-white'
                                                : 'bg-slate-900 hover:bg-slate-800 text-white'
                                                }`}
                                        >
                                            {tr('এই প্যাকেজটি বুক করুন', 'Book This Plan')}
                                        </button>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>
            )}

            {/* Comparison: Manual vs EduSheba (Convincing Value Prop) */}
            <section className="py-12 container mx-auto px-4 max-w-6xl">
                <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
                    <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-700 font-extrabold text-xs">
                        {tr('কেন পরিবর্তন জরুরি?', 'Why Upgrade Now?')}
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                        {tr(`আগের ম্যানুয়াল ঝামেলা বনাম ${brandName} স্মার্ট সলিউশন`, `Manual Hassle vs ${brandName} Smart Automation`)}
                    </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="rounded-3xl p-6 bg-rose-50/70 border border-rose-200 space-y-3">
                        <h3 className="font-extrabold text-base text-rose-900">{tr('পুরনো ম্যানুয়াল পদ্ধতি', 'Old Manual System')}</h3>
                        <ul className="space-y-2 text-xs text-rose-900/80 font-semibold">
                            <li>• {tr('ক্লাস রুটিন বানাতে গিয়ে শিক্ষক ও রুমের সময় মিলে যায় (কনফ্লিক্ট)', 'Hours wasted fixing teacher/room conflicts in routines')}</li>
                            <li>• {tr('কাগজের হাজিরা ও অভিভাবকদের অনুপস্থিতি জানাতে দেরি হওয়া', 'Paper registers & delayed absent alerts to guardians')}</li>
                            <li>• {tr('ভর্তি ও বেতন আদায়ের হিসাব মেলাতে ভুল ও গরমিল', 'Manual fee ledger mistakes and cash tracking issues')}</li>
                            <li>• {tr('কম্পিউটার নষ্ট হলে সব ডাটা হারিয়ে যাওয়ার ভয়', 'Risk of losing years of records if a local PC crashes')}</li>
                        </ul>
                    </div>
                    <div className="rounded-3xl p-6 bg-emerald-50/70 border border-emerald-200 space-y-3">
                        <h3 className="font-extrabold text-base text-emerald-900">{tr(`${brandName} স্মার্ট অটোমেশন`, `${brandName} Smart Automation`)}</h3>
                        <ul className="space-y-2 text-xs text-emerald-900/90 font-semibold">
                            <li>✓ {tr('১ ক্লিকেই কনফ্লিক্ট-ফ্রি অটো রুটিন ও টিফিন ব্রেক ম্যানেজমেন্ট', '1-click conflict-free auto routine & tiffin break control')}</li>
                            <li>✓ {tr('ZKTeco বা সিমুলেটরে পাঞ্চ করলেই অভিভাবকের ফোনে অটো SMS', 'Instant Check-In/Out guardian SMS via ZKTeco or Simulator')}</li>
                            <li>✓ {tr('bKash, SSLCommerz, shurjoPay-তে অনলাইন ভর্তি ও অটো রসিদ', 'Online admission & fee collection via 5 BD gateways')}</li>
                            <li>✓ {tr('প্রতিষ্ঠানের আলাদা ডাটাবেজ + Google Drive অটো-ব্যাকআপ', 'Dedicated database + automatic Google Drive backups')}</li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* Live Demo Showcase Section */}
            {hasDemosSection && (
                <section id="demos" className="py-14 sm:py-20 bg-slate-100/70 border-y border-slate-200/70">
                    <div className="container mx-auto px-4 max-w-7xl">
                        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
                            <span className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 font-extrabold text-xs">
                                {tr('লাইভ ডেমো ও থিম গ্যালারি', 'Live Demos & Theme Gallery')}
                            </span>
                            <h2 className="text-2xl sm:text-4xl font-black text-slate-900">
                                {tr('আপনার পছন্দের থিম ও ডেমো ঘুরে দেখুন', 'Explore Our Live Themes & Demos')}
                            </h2>
                            <p className="text-xs sm:text-sm text-slate-500">
                                {tr('প্রতিটি ডেমোতে ক্লিক করে সরাসরি অ্যাডমিন, টিচার ও স্টুডেন্ট প্যানেল পরীক্ষা করে দেখতে পারবেন।', 'Click any demo below to explore the live Admin, Teacher & Student portals.')}
                            </p>
                        </div>

                        <div className={`grid gap-6 ${demos.length === 1 ? 'max-w-xl mx-auto grid-cols-1' : demos.length === 2 ? 'max-w-4xl mx-auto grid-cols-1 md:grid-cols-2' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'}`}>
                            {demos.map((dm, idx) => {
                                const href = dm.url || '#contact';
                                const isExternal = href.startsWith('http');
                                return (
                                    <a
                                        key={idx}
                                        href={href}
                                        target={isExternal ? '_blank' : undefined}
                                        rel={isExternal ? 'noreferrer' : undefined}
                                        className="group bg-white rounded-3xl border border-slate-200/90 shadow-xs hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 overflow-hidden flex flex-col"
                                    >
                                        <div className="bg-slate-900 px-3.5 py-2 flex items-center justify-between border-b border-slate-800">
                                            <div className="flex items-center gap-1.5">
                                                <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                                                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                                                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                                            </div>
                                            <span className="text-[10px] font-mono text-slate-400 truncate max-w-[200px]">
                                                {dm.url ? dm.url.replace(/^https?:\/\//, '') : 'demo.eduseba.site'}
                                            </span>
                                            <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-white transition" />
                                        </div>

                                        <div className="aspect-video bg-gradient-to-br from-slate-100 to-indigo-50 overflow-hidden relative">
                                            {dm.image_url ? (
                                                <img
                                                    src={dm.image_url}
                                                    alt={tr(dm.title_bn, dm.title_en)}
                                                    loading="lazy"
                                                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                                                />
                                            ) : (
                                                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center space-y-2 bg-gradient-to-br from-indigo-950 via-slate-900 to-teal-950 text-white">
                                                    <GraduationCap className="w-10 h-10 text-teal-300" />
                                                    <span className="font-black text-base">{tr(dm.title_bn, dm.title_en)}</span>
                                                    <span className="text-[11px] text-slate-300">{tr('স্ক্রিনশট অ্যাডমিন থেকে যোগ করুন', 'Upload preview in Admin')}</span>
                                                </div>
                                            )}
                                            {(dm.tag_bn || dm.tag_en) && (
                                                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-900/80 backdrop-blur-xs text-white text-[10px] font-extrabold">
                                                    {tr(dm.tag_bn, dm.tag_en)}
                                                </span>
                                            )}
                                        </div>

                                        <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                                            <div>
                                                <h3 className="font-extrabold text-base text-slate-900 group-hover:text-indigo-600 transition">
                                                    {tr(dm.title_bn, dm.title_en)}
                                                </h3>
                                                {(dm.desc_bn || dm.desc_en) && (
                                                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                                                        {tr(dm.desc_bn, dm.desc_en)}
                                                    </p>
                                                )}
                                            </div>
                                            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-extrabold" style={{ color: primaryColor }}>
                                                <span>{tr('লাইভ ডেমো দেখুন', 'Open Live Demo')}</span>
                                                <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                                            </div>
                                        </div>
                                    </a>
                                );
                            })}
                        </div>
                    </div>
                </section>
            )}

            {/* Testimonials (Text + Image + Video Reviews) */}
            {settings.show_testimonials !== '0' && testimonials.length > 0 && (
                <section id="reviews" className="py-14 container mx-auto px-4 max-w-6xl">
                    <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
                        <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-700 font-extrabold text-xs">
                            {tr('গ্রাহকদের বাস্তব অভিজ্ঞতা', 'Verified Customer Reviews')}
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                            {tr('আমাদের কাস্টমাররা কী বলছেন?', 'What Our Customers Say')}
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {testimonials.map((tm, idx) => {
                            const ytRev = extractYoutubeId(tm.youtube_url);
                            return (
                                <div key={idx} className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
                                    {(ytRev || tm.video_url) && (
                                        <div className="aspect-video rounded-2xl overflow-hidden bg-slate-900">
                                            {ytRev ? (
                                                <iframe className="w-full h-full" src={`https://www.youtube.com/embed/${ytRev}?rel=0`} title={tm.name_bn} allowFullScreen />
                                            ) : (
                                                <video src={tm.video_url} controls className="w-full h-full object-cover" />
                                            )}
                                        </div>
                                    )}
                                    {!ytRev && !tm.video_url && tm.image_url && (
                                        <img src={tm.image_url} alt={tm.name_bn} className="w-full h-48 object-cover rounded-2xl border border-slate-100" />
                                    )}
                                    <div className="flex items-center gap-1 text-amber-400">
                                        {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                                    </div>
                                    {tm.quote_bn && (
                                        <p className="text-sm text-slate-700 leading-relaxed">“{tr(tm.quote_bn, tm.quote_en)}”</p>
                                    )}
                                    <div className="flex items-center gap-3 pt-1">
                                        {tm.image_url && (ytRev || tm.video_url) && (
                                            <img src={tm.image_url} alt={tm.name_bn} className="w-10 h-10 rounded-full object-cover border border-slate-200" />
                                        )}
                                        <div>
                                            <p className="font-extrabold text-slate-900 text-sm">{tr(tm.name_bn, tm.name_en)}</p>
                                            <p className="text-xs text-slate-500">{tr(tm.role_bn, tm.role_en)}</p>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </section>
            )}

            {/* FAQ Section */}
            {settings.show_faq !== '0' && faqs.length > 0 && (
                <section id="faq" className="py-14 bg-white border-t border-slate-200/80">
                    <div className="container mx-auto px-4 max-w-3xl">
                        <h2 className="text-2xl sm:text-3xl font-black text-center text-slate-900 mb-8">
                            {tr('সচরাচর জিজ্ঞাসিত প্রশ্ন (FAQ)', 'Frequently Asked Questions')}
                        </h2>
                        <div className="space-y-3">
                            {faqs.map((fq, idx) => (
                                <div key={idx} className="rounded-2xl border border-slate-200 bg-slate-50 overflow-hidden">
                                    <button
                                        type="button"
                                        onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                                        className="w-full px-5 py-4 text-left flex items-center justify-between gap-3 font-extrabold text-sm text-slate-900"
                                    >
                                        <span>{tr(fq.q_bn, fq.q_en)}</span>
                                        <ChevronDown className={`w-4 h-4 shrink-0 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
                                    </button>
                                    {openFaq === idx && (
                                        <div className="px-5 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-200/70 pt-3 bg-white">
                                            {tr(fq.a_bn, fq.a_en)}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Contact & Demo Booking Section */}
            {settings.show_contact !== '0' && (
                <section id="contact" className="py-14 sm:py-20 bg-slate-900 text-white">
                    <div className="container mx-auto px-4 max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        <div className="lg:col-span-5 space-y-5">
                            <span className="px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-200 text-xs font-bold">
                                {tr('ডেমো বুকিং ও যোগাযোগ', 'Demo Booking & Contact')}
                            </span>
                            <h2 className="text-2xl sm:text-3xl font-black leading-snug">
                                {tr('আপনার প্রতিষ্ঠানের জন্য আজই ডেমো বুক করুন', 'Book a Dedicated Demo for Your Institution')}
                            </h2>
                            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                                {tr('প্রতিষ্ঠানের তথ্য দিয়ে ফর্মটি জমা দিন অথবা সরাসরি WhatsApp ও ফোনে কথা বলুন।', 'Submit your institution info or reach out directly via WhatsApp or phone call.')}
                            </p>

                            <div className="space-y-3 text-xs sm:text-sm">
                                <a href={whatsappUrl} target="_blank" rel="noreferrer" className="flex items-center gap-3 p-3.5 rounded-2xl bg-emerald-500/15 border border-emerald-400/30 hover:bg-emerald-500/25 transition">
                                    <MessageCircle className="w-5 h-5 text-emerald-400 shrink-0" />
                                    <div>
                                        <p className="font-extrabold text-emerald-300">WhatsApp</p>
                                        <p className="text-slate-200 font-mono">+{whatsappClean}</p>
                                    </div>
                                </a>
                                {settings.contact_phone && (
                                    <a href={phoneHref} className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition">
                                        <Phone className="w-5 h-5 text-indigo-400 shrink-0" />
                                        <div>
                                            <p className="font-extrabold text-indigo-300">{tr('সরাসরি কল করুন', 'Direct Call')}</p>
                                            <p className="text-slate-200 font-mono">{settings.contact_phone}</p>
                                        </div>
                                    </a>
                                )}
                                {settings.contact_email && (
                                    <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/5 border border-white/10">
                                        <Mail className="w-5 h-5 text-sky-400 shrink-0" />
                                        <span>{settings.contact_email}</span>
                                    </div>
                                )}
                                {(settings.contact_address_bn || settings.contact_address_en) && (
                                    <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/5 border border-white/10">
                                        <MapPin className="w-5 h-5 text-amber-400 shrink-0" />
                                        <span>{tr(settings.contact_address_bn, settings.contact_address_en)}</span>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="lg:col-span-7 bg-white text-slate-900 rounded-3xl p-6 sm:p-8 shadow-2xl">
                            <h3 className="text-lg font-extrabold mb-4">{tr('ডেমো বুকিং / প্রজেক্ট অর্ডার ফর্ম', 'Demo Booking / Project Request Form')}</h3>

                            {(flash?.success || submittedSuccess) && (
                                <div className="mb-4 p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold space-y-2">
                                    <p>{flash?.success || tr('আপনার বুকিং তথ্য সফলভাবে পাঠানো হয়েছে!', 'Your booking request has been submitted!')}</p>
                                    <a href={whatsappUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-emerald-700 underline">
                                        <MessageCircle className="w-3.5 h-3.5" />
                                        <span>{tr('দ্রুত কথা বলতে WhatsApp-এ মেসেজ দিন', 'Message on WhatsApp for faster response')}</span>
                                    </a>
                                </div>
                            )}

                            <form onSubmit={handleLeadSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
                                <div>
                                    <label className="block font-bold text-slate-700 mb-1">{tr('আপনার নাম *', 'Your Name *')}</label>
                                    <input type="text" required value={leadForm.name} onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 font-semibold" />
                                    {errors.name && <p className="text-rose-600 mt-1">{errors.name}</p>}
                                </div>
                                <div>
                                    <label className="block font-bold text-slate-700 mb-1">{tr('মোবাইল নম্বর *', 'Phone Number *')}</label>
                                    <input type="text" required value={leadForm.phone} onChange={(e) => setLeadForm({ ...leadForm, phone: e.target.value })} placeholder="017XXXXXXXX" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 font-mono font-bold" />
                                    {errors.phone && <p className="text-rose-600 mt-1">{errors.phone}</p>}
                                </div>
                                <div>
                                    <label className="block font-bold text-slate-700 mb-1">{tr('প্রতিষ্ঠানের নাম *', 'Institution Name *')}</label>
                                    <input type="text" required value={leadForm.institution_name} onChange={(e) => setLeadForm({ ...leadForm, institution_name: e.target.value })} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 font-semibold" />
                                </div>
                                <div>
                                    <label className="block font-bold text-slate-700 mb-1">{tr('শিক্ষার্থী সংখ্যা (আনুমানিক)', 'Approx. Students')}</label>
                                    <input type="text" value={leadForm.student_count} onChange={(e) => setLeadForm({ ...leadForm, student_count: e.target.value })} placeholder="e.g. 500" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 font-semibold" />
                                </div>
                                <div>
                                    <label className="block font-bold text-slate-700 mb-1">{tr('ইমেইল (ঐচ্ছিক)', 'Email (Optional)')}</label>
                                    <input type="email" value={leadForm.email} onChange={(e) => setLeadForm({ ...leadForm, email: e.target.value })} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 font-semibold" />
                                </div>
                                <div>
                                    <label className="block font-bold text-slate-700 mb-1.5">{tr('আগ্রহী প্যাকেজ', 'Preferred Billing')}</label>
                                    <select
                                        value={leadForm.plan_interest}
                                        onChange={(e) => setLeadForm({ ...leadForm, plan_interest: e.target.value })}
                                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 font-semibold text-slate-800 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none transition"
                                    >
                                        <option value="">{tr('নির্বাচন করুন (ঐচ্ছিক)', 'Select Plan (Optional)')}</option>
                                        <option value="Monthly">{tr('মাসিক (Monthly)', 'Monthly')}</option>
                                        <option value="Yearly">{tr('বাৎসরিক (Yearly — ২ মাস ফ্রি)', 'Yearly (2 Months Free)')}</option>
                                    </select>
                                </div>
                                <div className="sm:col-span-2">
                                    <label className="block font-bold text-slate-700 mb-1">{tr('বিস্তারিত বার্তা', 'Message')}</label>
                                    <textarea rows={3} value={leadForm.message} onChange={(e) => setLeadForm({ ...leadForm, message: e.target.value })} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 font-semibold" />
                                </div>
                                <button
                                    type="submit"
                                    disabled={submitting}
                                    className="sm:col-span-2 py-3.5 rounded-2xl text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-md disabled:opacity-50"
                                    style={{ backgroundColor: accentColor }}
                                >
                                    <Send className="w-4 h-4" />
                                    <span>{submitting ? tr('পাঠানো হচ্ছে...', 'Sending...') : tr('ডেমো বুকিং কনফার্ম করুন', 'Confirm Demo Booking')}</span>
                                </button>
                            </form>
                        </div>
                    </div>
                </section>
            )}

            {/* Footer — NO Login link */}
            <footer className="bg-slate-950 text-slate-400 py-6 border-t border-slate-800 text-xs">
                <div className="container mx-auto px-4 max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-center sm:text-left">
                        {settings.brand_logo && (
                            <img src={settings.brand_logo} alt={brandName} className="w-6 h-6 rounded-lg object-contain bg-white p-0.5 shrink-0" />
                        )}
                        <p>© {new Date().getFullYear()} {brandName}. {tr(settings.footer_text_bn, settings.footer_text_en)}</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <a href={demoSectionHref} target={!hasDemosSection && demoSectionHref.startsWith('http') ? '_blank' : undefined} rel={!hasDemosSection && demoSectionHref.startsWith('http') ? 'noreferrer' : undefined} className="hover:text-white font-bold">
                            {tr('ডেমো দেখুন', 'View Demo')}
                        </a>
                        <button type="button" onClick={() => openBooking()} className="hover:text-white font-bold">
                            {tr('বুক ডেমো', 'Book Demo')}
                        </button>
                    </div>
                </div>
            </footer>

            {/* Book Demo Modal */}
            {bookModalOpen && (
                <div className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-sm flex items-center justify-center p-4">
                    <div className="bg-white text-slate-900 rounded-3xl max-w-lg w-full max-h-[90dvh] flex flex-col overflow-hidden shadow-2xl border border-slate-200/80">
                        <div className="px-6 py-4 bg-slate-50/80 border-b border-slate-100 flex items-start justify-between gap-3 shrink-0">
                            <div>
                                <span
                                    className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider text-white mb-1.5"
                                    style={{ backgroundColor: primaryColor }}
                                >
                                    {tr('ফ্রি ডেমো বুকিং', 'Free Demo Request')}
                                </span>
                                <h3 className="font-black text-lg text-slate-900 leading-tight">{tr('আপনার প্রতিষ্ঠানের ডেমো বুক করুন', 'Book a Demo for Your Institution')}</h3>
                                <p className="text-xs text-slate-500 mt-0.5">{tr('তথ্যগুলো দিন, আমাদের টিম দ্রুত আপনার সাথে যোগাযোগ করবে।', 'Fill in your details and our team will reach out shortly.')}</p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setBookModalOpen(false)}
                                aria-label="Close"
                                className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition shrink-0"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form
                            onSubmit={handleLeadSubmit}
                            className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs overflow-y-auto [scrollbar-width:thin] [scrollbar-color:#cbd5e1_transparent] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-slate-300"
                        >
                            <div>
                                <label className="block font-bold text-slate-700 mb-1.5">{tr('আপনার নাম *', 'Your Name *')}</label>
                                <input
                                    type="text"
                                    required
                                    value={leadForm.name}
                                    onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })}
                                    placeholder={tr('আপনার পূর্ণ নাম', 'Your full name')}
                                    className="w-full bg-slate-50/80 border border-slate-200 rounded-xl px-3.5 py-2.5 font-semibold text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none transition"
                                />
                            </div>
                            <div>
                                <label className="block font-bold text-slate-700 mb-1.5">{tr('মোবাইল নম্বর *', 'Phone Number *')}</label>
                                <input
                                    type="tel"
                                    required
                                    value={leadForm.phone}
                                    onChange={(e) => setLeadForm({ ...leadForm, phone: e.target.value })}
                                    placeholder="017XXXXXXXX"
                                    className="w-full bg-slate-50/80 border border-slate-200 rounded-xl px-3.5 py-2.5 font-mono font-bold text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none transition"
                                />
                            </div>
                            <div className="sm:col-span-2">
                                <label className="block font-bold text-slate-700 mb-1.5">{tr('প্রতিষ্ঠানের নাম *', 'Institution Name *')}</label>
                                <input
                                    type="text"
                                    required
                                    value={leadForm.institution_name}
                                    onChange={(e) => setLeadForm({ ...leadForm, institution_name: e.target.value })}
                                    placeholder={tr('স্কুল / মাদ্রাসা / কলেজের নাম', 'School / Madrasa / College name')}
                                    className="w-full bg-slate-50/80 border border-slate-200 rounded-xl px-3.5 py-2.5 font-semibold text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none transition"
                                />
                            </div>
                            <div>
                                <label className="block font-bold text-slate-700 mb-1.5">{tr('শিক্ষার্থী সংখ্যা', 'Approx. Students')}</label>
                                <input
                                    type="text"
                                    value={leadForm.student_count}
                                    onChange={(e) => setLeadForm({ ...leadForm, student_count: e.target.value })}
                                    placeholder={tr('যেমন: ৫০০', 'e.g. 500')}
                                    className="w-full bg-slate-50/80 border border-slate-200 rounded-xl px-3.5 py-2.5 font-semibold text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none transition"
                                />
                            </div>
                            <div>
                                <label className="block font-bold text-slate-700 mb-1.5">{tr('আগ্রহী প্যাকেজ', 'Preferred Plan')}</label>
                                <select
                                    value={leadForm.plan_interest}
                                    onChange={(e) => setLeadForm({ ...leadForm, plan_interest: e.target.value })}
                                    className="w-full bg-slate-50/80 border border-slate-200 rounded-xl px-3.5 py-2.5 font-semibold text-slate-900 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none transition"
                                >
                                    <option value="">{tr('নির্বাচন করুন (ঐচ্ছিক)', 'Select Plan (Optional)')}</option>
                                    <option value="Monthly">{tr('মাসিক (Monthly)', 'Monthly')}</option>
                                    <option value="Yearly">{tr('বাৎসরিক (Yearly — ২ মাস ফ্রি)', 'Yearly (2 Months Free)')}</option>
                                </select>
                            </div>
                            <div className="sm:col-span-2">
                                <label className="block font-bold text-slate-700 mb-1.5">{tr('বিস্তারিত / প্রশ্ন (ঐচ্ছিক)', 'Notes / Questions (Optional)')}</label>
                                <textarea
                                    rows={2}
                                    value={leadForm.message}
                                    onChange={(e) => setLeadForm({ ...leadForm, message: e.target.value })}
                                    placeholder={tr('কিছু জানার থাকলে লিখুন...', 'Anything you would like us to know...')}
                                    className="w-full bg-slate-50/80 border border-slate-200 rounded-xl px-3.5 py-2.5 font-semibold text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none transition resize-none"
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={submitting}
                                className="sm:col-span-2 py-3.5 rounded-2xl text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg hover:opacity-95 active:scale-[0.99] transition disabled:opacity-50"
                                style={{ backgroundColor: primaryColor }}
                            >
                                <Send className="w-4 h-4" />
                                <span>{submitting ? tr('পাঠানো হচ্ছে...', 'Sending...') : tr('ডেমো বুকিং কনফার্ম করুন', 'Confirm Demo Booking')}</span>
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {/* Floating WhatsApp Button */}
            <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                title="Chat on WhatsApp"
                className="fixed bottom-4 right-4 z-40 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-2xl flex items-center justify-center transition-transform hover:scale-110"
            >
                <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6" />
            </a>
        </div>
    );
}
