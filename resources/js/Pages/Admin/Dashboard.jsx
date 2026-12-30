import React, { useState } from 'react';
import { Head, router, usePage } from '@inertiajs/react';
import {
    Settings,
    Sparkles,
    CreditCard,
    MessageSquare,
    LogOut,
    ExternalLink,
    Save,
    Plus,
    Trash2,
    Phone,
    MessageCircle,
    User,
    GraduationCap,
    Video,
    Globe,
    Menu,
    X,
    BookOpen,
    Image as ImageIcon,
} from 'lucide-react';
import GuideManager from '../../Components/Admin/GuideManager';
import LandingMediaManager from '../../Components/Admin/LandingMediaManager';

const safeJson = (raw, fallback = []) => {
    try {
        const parsed = JSON.parse(raw || '[]');
        return Array.isArray(parsed) ? parsed : fallback;
    } catch {
        return fallback;
    }
};

export default function Dashboard({ settings = {}, leads = [], stats = {}, guides = [], guideCategories = [] }) {
    const { auth, flash = {} } = usePage().props;
    const [tab, setTab] = useState('leads');
    const [mobileNav, setMobileNav] = useState(false);
    const [saving, setSaving] = useState(false);
    const [uploadingIdx, setUploadingIdx] = useState(null);

    const [form, setForm] = useState({
        brand_name: settings.brand_name || 'EduSeba',
        brand_tagline_bn: settings.brand_tagline_bn || '',
        brand_tagline_en: settings.brand_tagline_en || '',
        primary_color: settings.primary_color || '#4f46e5',
        accent_color: settings.accent_color || '#0d9488',
        demo_url: settings.demo_url || '',
        demo_btn_bn: settings.demo_btn_bn || 'লাইভ ডেমো দেখুন',
        demo_btn_en: settings.demo_btn_en || 'View Live Demo',
        whatsapp_number: settings.whatsapp_number || '',
        whatsapp_default_msg: settings.whatsapp_default_msg || '',
        contact_phone: settings.contact_phone || '',
        contact_email: settings.contact_email || '',
        contact_address_bn: settings.contact_address_bn || '',
        contact_address_en: settings.contact_address_en || '',
        hero_badge_bn: settings.hero_badge_bn || '',
        hero_badge_en: settings.hero_badge_en || '',
        hero_title_bn: settings.hero_title_bn || '',
        hero_title_en: settings.hero_title_en || '',
        hero_subtitle_bn: settings.hero_subtitle_bn || '',
        hero_subtitle_en: settings.hero_subtitle_en || '',
        hero_image: settings.hero_image || '',
        youtube_video_url: settings.youtube_video_url || '',
        main_video_file: settings.main_video_file || '',
        video_title_bn: settings.video_title_bn || '',
        video_title_en: settings.video_title_en || '',
        video_subtitle_bn: settings.video_subtitle_bn || '',
        video_subtitle_en: settings.video_subtitle_en || '',
        video_autoplay: settings.video_autoplay ?? '1',
        show_video: settings.show_video ?? '1',
        footer_text_bn: settings.footer_text_bn || '',
        footer_text_en: settings.footer_text_en || '',
        seo_title: settings.seo_title || '',
        seo_description: settings.seo_description || '',
        seo_keywords: settings.seo_keywords || '',
        google_analytics_id: settings.google_analytics_id || '',
        google_tag_manager_id: settings.google_tag_manager_id || '',
        google_search_console_verification: settings.google_search_console_verification || '',
        google_verification_filename: settings.google_verification_filename || '',
        facebook_pixel_id: settings.facebook_pixel_id || '',
        show_features: settings.show_features ?? '1',
        show_demos: settings.show_demos ?? '1',
        show_pricing: settings.show_pricing ?? '1',
        show_testimonials: settings.show_testimonials ?? '1',
        show_faq: settings.show_faq ?? '1',
        show_contact: settings.show_contact ?? '1',
        comparison_old_image: settings.comparison_old_image || '',
        comparison_new_image: settings.comparison_new_image || '',
        ai_price_note: settings.ai_price_note || '',
        sms_cost_note: settings.sms_cost_note || '',
        setup_cost_note: settings.setup_cost_note || '',
        form_assurance_text: settings.form_assurance_text || '',
        page_about_title: settings.page_about_title || '',
        page_about_body: settings.page_about_body || '',
        page_contact_title: settings.page_contact_title || '',
        page_contact_body: settings.page_contact_body || '',
        page_privacy_title: settings.page_privacy_title || '',
        page_privacy_body: settings.page_privacy_body || '',
        page_terms_title: settings.page_terms_title || '',
        page_terms_body: settings.page_terms_body || '',
    });

    const [logoFile, setLogoFile] = useState(null);
    const [faviconFile, setFaviconFile] = useState(null);
    const [heroFile, setHeroFile] = useState(null);
    const [mainVideoFile, setMainVideoFile] = useState(null);

    const [featuresList, setFeaturesList] = useState(() => safeJson(settings.features_json, []));
    const [plansList, setPlansList] = useState(() => safeJson(settings.plans_json, []));
    const [faqsList, setFaqsList] = useState(() => safeJson(settings.faqs_json, []));
    const [testimonialsList, setTestimonialsList] = useState(() => safeJson(settings.testimonials_json, []));
    const [extraVideos, setExtraVideos] = useState(() => safeJson(settings.extra_videos_json, []));
    const [heroTabs, setHeroTabs] = useState(() => {
        const parsed = safeJson(settings.hero_tabs_json, []);
        return parsed.length > 0 ? parsed : [
            { tab: 'অটো রুটিন', title: '১-ক্লিক অটো ক্লাস রুটিন', desc: 'শিক্ষক, শ্রেণি, শাখা ও রুম অনুযায়ী কনফ্লিক্ট ছাড়াই অটো রুটিন তৈরি এবং পরে ড্র্যাগ-ড্রপ এডিট।', alt: 'অটো ক্লাস রুটিন — EduSeba', image_url: '' },
            { tab: 'হাজিরা', title: 'ডিভাইসসহ ও ডিভাইস ছাড়া স্মার্ট হাজিরা', desc: 'ZKTeco ডিভাইস ও মোবাইল চেক-ইন, IP Lock এবং সাথে সাথে অভিভাবকের মোবাইলে SMS।', alt: 'স্মার্ট হাজিরা ও SMS — EduSeba', image_url: '' },
            { tab: 'অনলাইন ফি ও ভর্তি', title: '৫টি পেমেন্ট গেটওয়েসহ অনলাইন ফি ও ভর্তি', desc: 'bKash, SSLCommerz, shurjoPay, aamarPay এবং EPS — অটোমেটিক বা অফিসে পেমেন্ট।', alt: 'অনলাইন ভর্তি ও পেমেন্ট — EduSeba', image_url: '' },
            { tab: 'AI সহায়তা', title: 'শিক্ষক ও শিক্ষার্থীর জন্য স্মার্ট AI', desc: 'শিক্ষক প্রশ্নপত্র তৈরি করবেন এবং শিক্ষার্থী পড়াশোনায় AI-এর সাহায্য নিতে পারবে।', alt: 'স্মার্ট AI সহায়তা — EduSeba', image_url: '' },
        ];
    });
    const [institutionTypes, setInstitutionTypes] = useState(() => {
        const parsed = safeJson(settings.institution_types_json, []);
        return parsed.length > 0 ? parsed : [
            { type: 'কিন্ডারগার্টেন', problem: 'ছোট শিশুদের হাজিরা, বেতন ও অভিভাবক যোগাযোগ হাতে সামলানো কঠিন।', solution: 'দৈনিক হাজিরার সাথে সাথে অভিভাবকের মোবাইলে SMS, সহজ ফি রসিদ, রুটিন ও অনলাইন ভর্তি।', guide_slug: 'kindergarten-management-software', alt: 'কিন্ডারগার্টেন ম্যানেজমেন্ট সফটওয়্যার — EduSeba', image_url: '' },
            { type: 'স্কুল', problem: 'অনেক শ্রেণি-শাখার রুটিন, পরীক্ষার ফল ও বকেয়ার হিসাব মেলানো সময়সাপেক্ষ।', solution: '১-ক্লিক অটো রুটিন, ZKTeco বা মোবাইল হাজিরা, পরীক্ষা-ট্যাবুলেশন ও পরিষ্কার বকেয়া হিসাব।', guide_slug: 'school-college-management-software', alt: 'স্কুল ম্যানেজমেন্ট সফটওয়্যার — EduSeba', image_url: '' },
            { type: 'কলেজ', problem: 'বিভাগভিত্তিক শিক্ষার্থী, অনলাইন ভর্তি পেমেন্ট ও স্টাফ পেরোল ব্যবস্থাপনা জটিল।', solution: 'অনলাইন ভর্তি ও ৫টি পেমেন্ট গেটওয়ে, আলাদা ফি-বেতন কাঠামো ও Google Drive অটো-ব্যাকআপ।', guide_slug: 'school-college-management-software', alt: 'কলেজ ম্যানেজমেন্ট সফটওয়্যার — EduSeba', image_url: '' },
            { type: 'মাদ্রাসা', problem: 'মাদ্রাসার বিভাগ, বেতন-ভাতা ও আলাদা ইসলামিক ওয়েবসাইট থিম সাধারণ সফটওয়্যারে পাওয়া যায় না।', solution: 'মাদ্রাসার উপযোগী আলাদা ইসলামিক ওয়েবসাইট থিম, কাস্টম জামাত/বিভাগ ও AI প্রশ্ন সহায়তা।', guide_slug: 'madrasa-management-software', alt: 'মাদ্রাসা ম্যানেজমেন্ট সফটওয়্যার — EduSeba', image_url: '' },
        ];
    });
    const [showcaseTabs, setShowcaseTabs] = useState(() => {
        const parsed = safeJson(settings.showcase_tabs_json, []);
        return parsed.length > 0 ? parsed : [
            { tab: 'অ্যাডমিন প্যানেল', title: 'সম্পূর্ণ অ্যাডমিন ড্যাশবোর্ড', desc: 'এক স্ক্রিনেই আজকের হাজিরা, ফি আদায়, বকেয়া ও প্রতিষ্ঠানের সব রিপোর্ট দেখুন।', alt: 'অ্যাডমিন ড্যাশবোর্ড — স্কুল ম্যানেজমেন্ট সফটওয়্যার EduSeba', caption: 'অ্যাডমিন ড্যাশবোর্ড', image_url: '' },
            { tab: 'শিক্ষক প্যানেল', title: 'শিক্ষকদের নিজস্ব প্যানেল', desc: 'নিজের ক্লাস রুটিন, মোবাইল/IP-লক হাজিরা, প্রশ্নপত্র তৈরি ও AI সহায়তা।', alt: 'শিক্ষক প্যানেল — স্কুল ম্যানেজমেন্ট সফটওয়্যার EduSeba', caption: 'শিক্ষক প্যানেল', image_url: '' },
            { tab: 'অভিভাবক-শিক্ষার্থী প্যানেল', title: 'শিক্ষার্থী ও অভিভাবক পোর্টাল', desc: 'রুটিন, হাজিরার হিসাব, পরীক্ষার ফলাফল, অনলাইন ফি পেমেন্ট ও AI স্টাডি হেল্প।', alt: 'শিক্ষার্থী ও অভিভাবক পোর্টাল — EduSeba', caption: 'শিক্ষার্থী ও অভিভাবক পোর্টাল', image_url: '' },
            { tab: 'হাজিরা ডিভাইস ও SMS', title: 'ZKTeco ডিভাইস + তাৎক্ষণিক SMS', desc: 'ডিভাইসে পাঞ্চ বা মোবাইল চেক-ইনের সাথে সাথেই অভিভাবকের কাছে SMS পৌঁছে যাবে।', alt: 'ZKTeco হাজিরা ও SMS অ্যালার্ট — EduSeba', caption: 'হাজিরা ও SMS অ্যালার্ট', image_url: '' },
            { tab: 'ফি-র রসিদ ও মেমো', title: 'লেজার-ফ্রেন্ডলি ইনভয়েস ও রসিদ', desc: 'A4 বা A5 সাইজে পরিষ্কার সাদা-কালো ফি আদায়ের রসিদ ও স্বাক্ষরসহ প্রিন্ট।', alt: 'ফি আদায়ের রসিদ ও ইনভয়েস — EduSeba', caption: 'ফি রসিদ ও ইনভয়েস', image_url: '' },
        ];
    });
    const [onboardingSteps, setOnboardingSteps] = useState(() => {
        const parsed = safeJson(settings.onboarding_steps_json, []);
        return parsed.length > 0 ? parsed : [
            { step: '১', title: 'ডেমো দেখুন ও বুক করুন', desc: 'লাইভ ডেমো পরীক্ষা করুন অথবা ফর্ম পূরণ করে আপনার প্রতিষ্ঠানের ধরন জানান।', alt: 'ডেমো বুকিং ধাপ — EduSeba', image_url: '' },
            { step: '২', title: 'নিজস্ব ডোমেইন ও আলাদা ডাটাবেজ', desc: 'আপনার প্রতিষ্ঠানের ডোমেইনে আলাদা সুরক্ষিত ডাটাবেজ ও লোগো-কালার সেটআপ করা হবে।', alt: 'ডোমেইন ও ডাটাবেজ সেটআপ — EduSeba', image_url: '' },
            { step: '৩', title: 'লাইভ ড্যাশবোর্ডে কাজ শুরু', desc: 'স্টাফ ট্রেনিং ও ডেডিকেটেড সাপোর্টসহ দ্রুত আপনার প্রতিষ্ঠান ডিজিটালভাবে চালু করুন।', alt: 'লাইভ ড্যাশবোর্ড — EduSeba', image_url: '' },
        ];
    });
    const [demosList, setDemosList] = useState(() => {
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
    });
    const [statsList, setStatsList] = useState(() => {
        const parsed = safeJson(settings.stats_json, []);
        return parsed.length > 0 ? parsed : [
            { value: '150+', label_bn: 'সক্রিয় প্রতিষ্ঠান', desc: 'কিন্ডারগার্টেন, স্কুল, কলেজ ও মাদ্রাসা' },
            { value: '45,000+', label_bn: 'শিক্ষার্থী ম্যানেজড', desc: 'কোনো শিক্ষার্থী সংখ্যার লিমিট নেই' },
            { value: '99.9%', label_bn: 'সার্ভার আপটাইম', desc: 'প্রতিটি প্রতিষ্ঠানের জন্য আলাদা ডাটাবেজ' },
            { value: '24/7', label_bn: 'ডেডিকেটেড সাপোর্ট', desc: 'ফোন, WhatsApp ও অনলাইন সহায়তা' },
        ];
    });

    const [accountForm, setAccountForm] = useState({
        name: auth?.user?.name || '',
        email: auth?.user?.email || '',
        password: '',
    });

    const uploadMediaFile = async (file, key, onUploaded) => {
        if (!file) return;
        setUploadingIdx(key);
        try {
            const csrf = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '';
            const fd = new FormData();
            fd.append('file', file);
            const res = await fetch('/zhadmin/upload-media', {
                method: 'POST',
                headers: { 'X-CSRF-TOKEN': csrf, Accept: 'application/json' },
                body: fd,
            });
            const data = await res.json();
            if (data.ok && data.url) onUploaded(data.url);
        } finally {
            setUploadingIdx(null);
        }
    };

    const saveAllSettings = (e) => {
        if (e) e.preventDefault();
        setSaving(true);
        const payload = {
            ...form,
            stats_json: JSON.stringify(statsList),
            features_json: JSON.stringify(featuresList),
            plans_json: JSON.stringify(plansList),
            faqs_json: JSON.stringify(faqsList),
            testimonials_json: JSON.stringify(testimonialsList),
            extra_videos_json: JSON.stringify(extraVideos),
            demos_json: JSON.stringify(demosList),
            hero_tabs_json: JSON.stringify(heroTabs),
            institution_types_json: JSON.stringify(institutionTypes),
            showcase_tabs_json: JSON.stringify(showcaseTabs),
            onboarding_steps_json: JSON.stringify(onboardingSteps),
        };
        if (logoFile) payload.brand_logo = logoFile;
        if (faviconFile) payload.brand_favicon = faviconFile;
        if (heroFile) payload.hero_image = heroFile;
        if (mainVideoFile) payload.main_video_file = mainVideoFile;

        router.post('/zhadmin/settings', payload, {
            forceFormData: true,
            preserveScroll: true,
            onFinish: () => setSaving(false),
        });
    };

    const navItems = [
        { id: 'leads', label: 'লিড ও বুকিং', badge: stats.new_leads || 0, icon: MessageSquare },
        { id: 'brand', label: 'ব্র্যান্ড ও যোগাযোগ', icon: Settings },
        { id: 'hero', label: 'হিরো ও ভিডিও', icon: Video },
        { id: 'demos', label: 'ডেমো গ্যালারি', icon: ExternalLink },
        { id: 'features', label: 'ফিচার ও প্যাকেজ', icon: CreditCard },
        { id: 'reviews', label: 'রিভিউ ও FAQ', icon: Sparkles },
        { id: 'guides', label: 'গাইড ম্যানেজার', icon: BookOpen },
        { id: 'media_pages', label: 'স্ক্রিনশট ও পেজ', icon: ImageIcon },
        { id: 'seo', label: 'SEO ও Google', icon: Globe },
        { id: 'account', label: 'অ্যাডমিন অ্যাকাউন্ট', icon: User },
    ];

    const inputCls = 'w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400';
    const labelCls = 'block text-sm font-bold text-slate-700 mb-1.5';

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col lg:flex-row overflow-x-hidden">
            <Head title={`${form.brand_name} — Admin`} />

            {mobileNav && (
                <div onClick={() => setMobileNav(false)} className="fixed inset-0 z-30 bg-slate-900/50 backdrop-blur-[1px] lg:hidden" />
            )}

            {/* Clean Sidebar */}
            <aside className={`fixed lg:static inset-y-0 left-0 z-40 w-64 bg-white border-r border-slate-200/80 flex flex-col justify-between transition-transform duration-200 ${mobileNav ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
                <div className="p-5 space-y-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5 min-w-0">
                            {settings.brand_logo ? (
                                <img src={settings.brand_logo} alt={form.brand_name} className="w-9 h-9 rounded-xl object-contain bg-white border border-slate-200 p-0.5 shrink-0" />
                            ) : (
                                <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
                                    <GraduationCap className="w-5 h-5" />
                                </div>
                            )}
                            <div className="min-w-0">
                                <p className="font-black text-sm text-slate-900 truncate">{form.brand_name}</p>
                                <p className="text-[11px] text-slate-400 font-semibold">Admin CMS</p>
                            </div>
                        </div>
                        <button type="button" onClick={() => setMobileNav(false)} className="lg:hidden p-1.5 rounded-lg text-slate-400">
                            <X className="w-4 h-4" />
                        </button>
                    </div>

                    <nav className="space-y-1">
                        {navItems.map((item) => {
                            const Icon = item.icon;
                            const active = tab === item.id;
                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => { setTab(item.id); setMobileNav(false); }}
                                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-bold transition ${
                                        active
                                            ? 'bg-indigo-50 text-indigo-700'
                                            : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                                    }`}
                                >
                                    <span className="flex items-center gap-2.5">
                                        <Icon className="w-4 h-4 shrink-0" />
                                        <span>{item.label}</span>
                                    </span>
                                    {item.badge > 0 && (
                                        <span className="px-2 py-0.5 rounded-full bg-indigo-600 text-white text-[10px] font-bold">
                                            {item.badge}
                                        </span>
                                    )}
                                </button>
                            );
                        })}
                    </nav>
                </div>

                <div className="p-4 border-t border-slate-100 space-y-2 text-sm">
                    <a href="/" target="_blank" rel="noreferrer" className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold">
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>সাইট প্রিভিউ</span>
                    </a>
                    <button
                        type="button"
                        onClick={() => router.post('/zhadmin/logout')}
                        className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-rose-600 hover:bg-rose-50 font-bold"
                    >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>লগআউট</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 min-w-0">
                {/* Mobile Header */}
                <header className="lg:hidden bg-white border-b border-slate-200 px-4 h-14 flex items-center justify-between sticky top-0 z-30">
                    <button type="button" onClick={() => setMobileNav(true)} className="p-2 -ml-2 rounded-xl text-slate-700">
                        <Menu className="w-5 h-5" />
                    </button>
                    <span className="font-black text-sm">{form.brand_name} Admin</span>
                    <a href="/" target="_blank" rel="noreferrer" className="text-sm font-bold text-indigo-600">Preview</a>
                </header>

                <main className="max-w-5xl mx-auto p-4 sm:p-8 space-y-6">
                    {flash?.success && (
                        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-bold">
                            {flash.success}
                        </div>
                    )}

                    {/* TAB 1: LEADS */}
                    {tab === 'leads' && (
                        <div className="space-y-6">
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                <div className="bg-white rounded-2xl p-4 border border-slate-200/80">
                                    <p className="text-sm font-bold text-slate-400">মোট বুকিং</p>
                                    <p className="text-2xl font-black text-slate-900 mt-1">{stats.total_leads || 0}</p>
                                </div>
                                <div className="bg-white rounded-2xl p-4 border border-slate-200/80">
                                    <p className="text-sm font-bold text-indigo-500">নতুন লিড</p>
                                    <p className="text-2xl font-black text-indigo-600 mt-1">{stats.new_leads || 0}</p>
                                </div>
                                <div className="bg-white rounded-2xl p-4 border border-slate-200/80">
                                    <p className="text-sm font-bold text-amber-500">যোগাযোগ হয়েছে</p>
                                    <p className="text-2xl font-black text-amber-600 mt-1">{stats.contacted_leads || 0}</p>
                                </div>
                                <div className="bg-white rounded-2xl p-4 border border-slate-200/80">
                                    <p className="text-sm font-bold text-emerald-500">কনভার্টেড</p>
                                    <p className="text-2xl font-black text-emerald-600 mt-1">{stats.converted_leads || 0}</p>
                                </div>
                            </div>

                            <div className="bg-white rounded-2xl p-6 border border-slate-200/80 space-y-4">
                                <h2 className="font-extrabold text-sm text-slate-900">ডেমো বুকিং ও কাস্টমার লিড</h2>
                                {leads.length === 0 ? (
                                    <p className="text-xs text-slate-400 py-10 text-center">এখনো কোনো ডেমো বুকিং আসেনি।</p>
                                ) : (
                                    <div className="divide-y divide-slate-100">
                                        {leads.map((l) => (
                                            <div key={l.id} className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                                                <div className="space-y-1">
                                                    <div className="flex flex-wrap items-center gap-2">
                                                        <span className="font-extrabold text-sm text-slate-900">{l.name}</span>
                                                        {l.institution_name && <span className="px-2 py-0.5 rounded-lg bg-slate-100 text-slate-700 font-bold">{l.institution_name}</span>}
                                                        {l.institution_type && <span className="px-2 py-0.5 rounded-lg bg-teal-50 text-teal-700 font-bold">{l.institution_type}</span>}
                                                        {l.plan_interest && <span className="px-2 py-0.5 rounded-lg bg-indigo-50 text-indigo-700 font-bold">{l.plan_interest}</span>}
                                                    </div>
                                                    <p className="font-mono font-bold text-slate-600">
                                                        {l.phone} {l.email ? `• ${l.email}` : ''} {l.student_count ? `• শিক্ষার্থী: ${l.student_count}` : ''}
                                                    </p>
                                                    {l.message && <p className="text-slate-500">{l.message}</p>}
                                                </div>
                                                <div className="flex items-center gap-2 shrink-0">
                                                    <a href={`https://wa.me/${String(l.phone).replace(/[^\d]/g, '').replace(/^0/, '880')}`} target="_blank" rel="noreferrer" className="p-2 rounded-xl bg-emerald-50 text-emerald-700 hover:bg-emerald-100">
                                                        <MessageCircle className="w-4 h-4" />
                                                    </a>
                                                    <a href={`tel:${l.phone}`} className="p-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200">
                                                        <Phone className="w-4 h-4" />
                                                    </a>
                                                    <select
                                                        value={l.status}
                                                        onChange={(e) => router.put(`/zhadmin/leads/${l.id}`, { status: e.target.value, notes: l.notes || '' }, { preserveScroll: true })}
                                                        className="bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1.5 font-bold"
                                                    >
                                                        <option value="new">New</option>
                                                        <option value="contacted">Contacted</option>
                                                        <option value="converted">Converted</option>
                                                        <option value="archived">Archived</option>
                                                    </select>
                                                    <button type="button" onClick={() => router.delete(`/zhadmin/leads/${l.id}`, { preserveScroll: true })} className="p-2 rounded-xl text-rose-500 hover:bg-rose-50">
                                                        <Trash2 className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* TAB 2: BRAND & CONTACT */}
                    {tab === 'brand' && (
                        <form onSubmit={saveAllSettings} className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 space-y-6">
                            <div>
                                <h2 className="font-extrabold text-base text-slate-900">ব্র্যান্ড, ডেমো লিংক ও যোগাযোগ</h2>
                                <p className="text-xs text-slate-500 mt-0.5">সাবডোমেইন ডেমো URL, WhatsApp ও ফোন নম্বর এখান থেকে নিয়ন্ত্রণ করুন</p>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div><label className={labelCls}>ব্র্যান্ড নাম</label><input type="text" value={form.brand_name} onChange={(e) => setForm({ ...form, brand_name: e.target.value })} className={inputCls} /></div>
                                <div>
                                    <label className={labelCls}>লাইভ ডেমো গ্যালারি</label>
                                    <button type="button" onClick={() => setTab('demos')} className="w-full bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-700 rounded-xl px-3.5 py-2.5 text-sm font-extrabold text-left flex items-center justify-between transition">
                                        <span>একাধিক ডেমো ও স্ক্রিনশট ম্যানেজ করুন ({demosList.length}টি)</span>
                                        <ExternalLink className="w-4 h-4 shrink-0" />
                                    </button>
                                </div>
                                <div><label className={labelCls}>ট্যাগলাইন (বাংলা)</label><input type="text" value={form.brand_tagline_bn} onChange={(e) => setForm({ ...form, brand_tagline_bn: e.target.value })} className={inputCls} /></div>
                                <div><label className={labelCls}>Tagline (English)</label><input type="text" value={form.brand_tagline_en} onChange={(e) => setForm({ ...form, brand_tagline_en: e.target.value })} className={inputCls} /></div>
                                <div><label className={labelCls}>WhatsApp নম্বর (880 সহ)</label><input type="text" value={form.whatsapp_number} onChange={(e) => setForm({ ...form, whatsapp_number: e.target.value })} className={`${inputCls} font-mono`} /></div>
                                <div><label className={labelCls}>ডাইরেক্ট কল নম্বর</label><input type="text" value={form.contact_phone} onChange={(e) => setForm({ ...form, contact_phone: e.target.value })} className={`${inputCls} font-mono`} /></div>
                                <div><label className={labelCls}>ইমেইল</label><input type="email" value={form.contact_email} onChange={(e) => setForm({ ...form, contact_email: e.target.value })} className={inputCls} /></div>
                                <div><label className={labelCls}>ঠিকানা</label><input type="text" value={form.contact_address_bn} onChange={(e) => setForm({ ...form, contact_address_bn: e.target.value })} className={inputCls} /></div>
                                <div><label className={labelCls}>প্রাইমারি কালার</label><input type="color" value={form.primary_color} onChange={(e) => setForm({ ...form, primary_color: e.target.value })} className="w-full h-10 bg-slate-50 border border-slate-200 rounded-xl p-1" /></div>
                                <div><label className={labelCls}>অ্যাক্সেন্ট কালার</label><input type="color" value={form.accent_color} onChange={(e) => setForm({ ...form, accent_color: e.target.value })} className="w-full h-10 bg-slate-50 border border-slate-200 rounded-xl p-1" /></div>
                                <div>
                                    <label className={labelCls}>লোগো আপলোড (প্রস্তাবিত সাইজ: 360×90 px বা 400×100 px PNG)</label>
                                    <input type="file" accept="image/*" onChange={(e) => setLogoFile(e.target.files?.[0] || null)} className={inputCls} />
                                    {settings.brand_logo && <img src={settings.brand_logo} alt="Logo" className="mt-2 h-12 w-auto max-w-[200px] rounded-lg border border-slate-200 bg-white p-1 object-contain" />}
                                </div>
                                <div>
                                    <label className={labelCls}>ফেভিকন আপলোড</label>
                                    <input type="file" accept="image/*" onChange={(e) => setFaviconFile(e.target.files?.[0] || null)} className={inputCls} />
                                    {settings.brand_favicon && <img src={settings.brand_favicon} alt="Favicon" className="mt-2 h-8 w-8 rounded-lg border border-slate-200 bg-white p-0.5 object-contain" />}
                                </div>
                            </div>
                            <button type="submit" disabled={saving} className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-extrabold inline-flex items-center gap-2">
                                <Save className="w-4 h-4" />
                                <span>{saving ? 'সেভ হচ্ছে...' : 'সংরক্ষণ করুন'}</span>
                            </button>
                        </form>
                    )}

                    {/* TAB 3: HERO & VIDEO */}
                    {tab === 'hero' && (
                        <form onSubmit={saveAllSettings} className="space-y-6">
                            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 space-y-5">
                                <h2 className="font-extrabold text-base text-slate-900">হিরো সেকশন ও মূল ভিডিও</h2>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div><label className={labelCls}>হিরো টাইটেল (বাংলা)</label><input type="text" value={form.hero_title_bn} onChange={(e) => setForm({ ...form, hero_title_bn: e.target.value })} className={inputCls} /></div>
                                    <div><label className={labelCls}>Hero Title (English)</label><input type="text" value={form.hero_title_en} onChange={(e) => setForm({ ...form, hero_title_en: e.target.value })} className={inputCls} /></div>
                                    <div><label className={labelCls}>হিরো সাবটাইটেল (বাংলা)</label><textarea rows={3} value={form.hero_subtitle_bn} onChange={(e) => setForm({ ...form, hero_subtitle_bn: e.target.value })} className={inputCls} /></div>
                                    <div><label className={labelCls}>Hero Subtitle (English)</label><textarea rows={3} value={form.hero_subtitle_en} onChange={(e) => setForm({ ...form, hero_subtitle_en: e.target.value })} className={inputCls} /></div>
                                    <div><label className={labelCls}>YouTube ভিডিও লিংক</label><input type="text" value={form.youtube_video_url} onChange={(e) => setForm({ ...form, youtube_video_url: e.target.value })} placeholder="https://www.youtube.com/watch?v=..." className={`${inputCls} font-mono`} /></div>
                                    <div><label className={labelCls}>অথবা সরাসরি MP4 ভিডিও আপলোড</label><input type="file" accept="video/mp4,video/webm" onChange={(e) => setMainVideoFile(e.target.files?.[0] || null)} className={inputCls} /></div>
                                    <div><label className={labelCls}>ভিডিও শিরোনাম (বাংলা)</label><input type="text" value={form.video_title_bn} onChange={(e) => setForm({ ...form, video_title_bn: e.target.value })} className={inputCls} /></div>
                                    <div><label className={labelCls}>Video Title (English)</label><input type="text" value={form.video_title_en} onChange={(e) => setForm({ ...form, video_title_en: e.target.value })} className={inputCls} /></div>
                                </div>
                                <div className="flex flex-wrap gap-4 pt-2 border-t border-slate-100 text-sm font-bold">
                                    {[
                                        { k: 'video_autoplay', l: 'ভিডিও অটো-প্লে' },
                                        { k: 'show_video', l: 'ভিডিও সেকশন' },
                                        { k: 'show_features', l: 'ফিচার' },
                                        { k: 'show_pricing', l: 'প্যাকেজ' },
                                        { k: 'show_testimonials', l: 'রিভিউ' },
                                        { k: 'show_faq', l: 'FAQ' },
                                        { k: 'show_contact', l: 'বুকিং ফর্ম' },
                                    ].map((sw) => (
                                        <label key={sw.k} className="inline-flex items-center gap-2 cursor-pointer">
                                            <input type="checkbox" checked={form[sw.k] !== '0'} onChange={(e) => setForm({ ...form, [sw.k]: e.target.checked ? '1' : '0' })} className="rounded" />
                                            <span>{sw.l}</span>
                                        </label>
                                    ))}
                                </div>
                                <button type="submit" disabled={saving} className="px-6 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-extrabold inline-flex items-center gap-2">
                                    <Save className="w-4 h-4" />
                                    <span>{saving ? 'সেভ হচ্ছে...' : 'সংরক্ষণ করুন'}</span>
                                </button>
                            </div>

                            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 space-y-4">
                                <div className="flex items-center justify-between">
                                    <h3 className="font-extrabold text-sm text-slate-900">অতিরিক্ত ভিডিও গ্যালারি ({extraVideos.length})</h3>
                                    <button type="button" onClick={() => setExtraVideos([...extraVideos, { title_bn: 'নতুন ভিডিও', title_en: 'Demo Video', youtube_url: '', video_url: '' }])} className="px-3 py-1.5 rounded-xl bg-indigo-50 text-indigo-700 text-sm font-bold inline-flex items-center gap-1">
                                        <Plus className="w-3.5 h-3.5" />
                                        <span>যোগ করুন</span>
                                    </button>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {extraVideos.map((v, idx) => (
                                        <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2.5 text-sm">
                                            <div className="flex justify-between"><span className="font-bold">ভিডিও #{idx + 1}</span><button type="button" onClick={() => setExtraVideos(extraVideos.filter((_, i) => i !== idx))} className="text-rose-500"><Trash2 className="w-4 h-4" /></button></div>
                                            <input type="text" value={v.title_bn} onChange={(e) => { const n = [...extraVideos]; n[idx].title_bn = e.target.value; setExtraVideos(n); }} placeholder="শিরোনাম" className={inputCls} />
                                            <input type="text" value={v.youtube_url} onChange={(e) => { const n = [...extraVideos]; n[idx].youtube_url = e.target.value; setExtraVideos(n); }} placeholder="YouTube URL" className={`${inputCls} font-mono`} />
                                            <input type="file" accept="video/mp4,video/webm" onChange={(e) => uploadMediaFile(e.target.files?.[0], `ev_${idx}`, (url) => { const n = [...extraVideos]; n[idx].video_url = url; setExtraVideos(n); })} className={inputCls} />
                                            {uploadingIdx === `ev_${idx}` && <span className="text-indigo-600 font-bold">আপলোড হচ্ছে...</span>}
                                        </div>
                                    ))}
                                </div>
                                <button type="button" onClick={saveAllSettings} disabled={saving} className="px-6 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-extrabold inline-flex items-center gap-2">
                                    <Save className="w-4 h-4" />
                                    <span>{saving ? 'সেভ হচ্ছে...' : 'ভিডিও সেভ করুন'}</span>
                                </button>
                            </div>
                        </form>
                    )}

                    {/* TAB 4: FEATURES & PRICING */}
                    {tab === 'features' && (
                        <div className="space-y-6">
                            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 space-y-4">
                                <div className="flex items-center justify-between">
                                    <h2 className="font-extrabold text-sm">ফিচার কার্ড ({featuresList.length})</h2>
                                    <button type="button" onClick={() => setFeaturesList([...featuresList, { icon: 'Sparkles', title_bn: 'নতুন ফিচার', title_en: 'New Feature', desc_bn: '', desc_en: '' }])} className="px-3 py-1.5 rounded-xl bg-indigo-50 text-indigo-700 text-sm font-bold inline-flex items-center gap-1">
                                        <Plus className="w-3.5 h-3.5" /><span>ফিচার যোগ</span>
                                    </button>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {featuresList.map((f, idx) => (
                                        <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2 text-sm">
                                            <div className="flex justify-between"><span className="font-bold text-indigo-600">#{idx + 1}</span><button type="button" onClick={() => setFeaturesList(featuresList.filter((_, i) => i !== idx))} className="text-rose-500"><Trash2 className="w-4 h-4" /></button></div>
                                            <input type="text" value={f.title_bn} onChange={(e) => { const n = [...featuresList]; n[idx].title_bn = e.target.value; setFeaturesList(n); }} placeholder="শিরোনাম (বাংলা)" className={inputCls} />
                                            <input type="text" value={f.title_en} onChange={(e) => { const n = [...featuresList]; n[idx].title_en = e.target.value; setFeaturesList(n); }} placeholder="Title (English)" className={inputCls} />
                                            <textarea rows={2} value={f.desc_bn} onChange={(e) => { const n = [...featuresList]; n[idx].desc_bn = e.target.value; setFeaturesList(n); }} placeholder="বিবরণ (বাংলা)" className={inputCls} />
                                        </div>
                                    ))}
                                </div>
                                <button type="button" onClick={saveAllSettings} disabled={saving} className="px-6 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-extrabold inline-flex items-center gap-2">
                                    <Save className="w-4 h-4" /><span>{saving ? 'সেভ হচ্ছে...' : 'সংরক্ষণ করুন'}</span>
                                </button>
                            </div>

                            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 space-y-4">
                                <div className="flex items-center justify-between">
                                    <h2 className="font-extrabold text-sm">প্রাইসিং প্যাকেজ ({plansList.length})</h2>
                                    <button type="button" onClick={() => setPlansList([...plansList, { name_bn: 'নতুন প্যাকেজ', name_en: 'New Plan', price_bn: '৳ ২,০০০', price_en: '৳ 2,000', period_bn: '/ মাস', period_en: '/ month', badge_bn: '', badge_en: '', highlighted: false, features_bn: ['সুবিধা ১'], features_en: ['Feature 1'] }])} className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 text-sm font-bold inline-flex items-center gap-1">
                                        <Plus className="w-3.5 h-3.5" /><span>প্যাকেজ যোগ</span>
                                    </button>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                    {plansList.map((p, idx) => (
                                        <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2 text-sm">
                                            <div className="flex justify-between items-center">
                                                <label className="inline-flex items-center gap-1.5 font-bold"><input type="checkbox" checked={Boolean(p.highlighted)} onChange={(e) => { const n = [...plansList]; n[idx].highlighted = e.target.checked; setPlansList(n); }} className="rounded" /><span>হাইলাইটেড</span></label>
                                                <button type="button" onClick={() => setPlansList(plansList.filter((_, i) => i !== idx))} className="text-rose-500"><Trash2 className="w-4 h-4" /></button>
                                            </div>
                                            <input type="text" value={p.name_bn} onChange={(e) => { const n = [...plansList]; n[idx].name_bn = e.target.value; setPlansList(n); }} placeholder="প্যাকেজের নাম" className={inputCls} />
                                            <input type="text" value={p.price_bn} onChange={(e) => { const n = [...plansList]; n[idx].price_bn = e.target.value; setPlansList(n); }} placeholder="মূল্য" className={inputCls} />
                                            <textarea rows={3} value={(p.features_bn || []).join('\n')} onChange={(e) => { const n = [...plansList]; n[idx].features_bn = e.target.value.split('\n'); setPlansList(n); }} placeholder="প্রতি লাইনে সুবিধা" className={inputCls} />
                                        </div>
                                    ))}
                                </div>
                                <button type="button" onClick={saveAllSettings} disabled={saving} className="px-6 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-extrabold inline-flex items-center gap-2">
                                    <Save className="w-4 h-4" /><span>{saving ? 'সেভ হচ্ছে...' : 'সংরক্ষণ করুন'}</span>
                                </button>
                            </div>
                        </div>
                    )}

                    {/* TAB 4: DEMO GALLERY */}
                    {tab === 'demos' && (
                        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 space-y-5">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <div>
                                    <h2 className="font-extrabold text-base text-slate-900">লাইভ ডেমো গ্যালারি ({demosList.length}টি)</h2>
                                    <p className="text-xs text-slate-500 mt-0.5">প্রতিটি থিমের হোমপেজ স্ক্রিনশট, নাম এবং লাইভ ডেমো লিংক যুক্ত করুন। হেডার/হিরোর "ডেমো দেখুন" বাটনে ক্লিক করলে ভিজিটর এই সেকশনে আসবে।</p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <select value={form.show_demos} onChange={(e) => setForm({ ...form, show_demos: e.target.value })} className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm font-bold">
                                        <option value="1">সেকশন দেখান</option>
                                        <option value="0">লুকিয়ে রাখুন</option>
                                    </select>
                                    <button
                                        type="button"
                                        onClick={() => setDemosList([...demosList, {
                                            title_bn: `ডেমো ${demosList.length + 1} — নতুন থিম`,
                                            title_en: `Demo ${demosList.length + 1} — New Theme`,
                                            tag_bn: 'স্কুল / মাদ্রাসা',
                                            tag_en: 'School / Madrasa',
                                            desc_bn: '',
                                            desc_en: '',
                                            url: '',
                                            image_url: '',
                                        }])}
                                        className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-extrabold inline-flex items-center gap-1.5 transition"
                                    >
                                        <Plus className="w-4 h-4" /><span>নতুন ডেমো যোগ</span>
                                    </button>
                                </div>
                            </div>

                            {demosList.length === 0 ? (
                                <div className="p-8 rounded-2xl border border-dashed border-slate-300 text-center text-xs text-slate-500">
                                    এখনো কোনো ডেমো যুক্ত করা হয়নি। উপরে "নতুন ডেমো যোগ" বাটনে ক্লিক করে ডেমো ও স্ক্রিনশট যুক্ত করুন।
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {demosList.map((dm, idx) => (
                                        <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3 text-sm">
                                            <div className="flex items-center justify-between">
                                                <span className="font-extrabold text-indigo-700">ডেমো #{idx + 1}</span>
                                                <button type="button" onClick={() => setDemosList(demosList.filter((_, i) => i !== idx))} className="p-1 text-rose-500 hover:bg-rose-50 rounded-lg">
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>

                                            <div className="grid grid-cols-2 gap-2">
                                                <div>
                                                    <label className="text-sm font-bold text-slate-600 block mb-1">ডেমোর নাম (বাংলা)</label>
                                                    <input type="text" value={dm.title_bn || ''} onChange={(e) => { const n = [...demosList]; n[idx].title_bn = e.target.value; setDemosList(n); }} placeholder="ডেমো ১ — মডার্ন থিম" className={inputCls} />
                                                </div>
                                                <div>
                                                    <label className="text-sm font-bold text-slate-600 block mb-1">Demo Title (English)</label>
                                                    <input type="text" value={dm.title_en || ''} onChange={(e) => { const n = [...demosList]; n[idx].title_en = e.target.value; setDemosList(n); }} placeholder="Demo 1 — Modern Theme" className={inputCls} />
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-2 gap-2">
                                                <div>
                                                    <label className="text-sm font-bold text-slate-600 block mb-1">ট্যাগ / ক্যাটাগরি (বাংলা)</label>
                                                    <input type="text" value={dm.tag_bn || ''} onChange={(e) => { const n = [...demosList]; n[idx].tag_bn = e.target.value; setDemosList(n); }} placeholder="স্কুল ও কলেজ" className={inputCls} />
                                                </div>
                                                <div>
                                                    <label className="text-sm font-bold text-slate-600 block mb-1">Tag (English)</label>
                                                    <input type="text" value={dm.tag_en || ''} onChange={(e) => { const n = [...demosList]; n[idx].tag_en = e.target.value; setDemosList(n); }} placeholder="School & College" className={inputCls} />
                                                </div>
                                            </div>

                                            <div>
                                                <label className="text-sm font-bold text-slate-600 block mb-1">লাইভ ডেমো URL *</label>
                                                <input type="url" value={dm.url || ''} onChange={(e) => { const n = [...demosList]; n[idx].url = e.target.value; setDemosList(n); }} placeholder="https://demo1.eduseba.site" className={`${inputCls} font-mono`} />
                                            </div>

                                            <div className="grid grid-cols-2 gap-2">
                                                <div>
                                                    <label className="text-sm font-bold text-slate-600 block mb-1">সংক্ষিপ্ত বিবরণ (বাংলা)</label>
                                                    <input type="text" value={dm.desc_bn || ''} onChange={(e) => { const n = [...demosList]; n[idx].desc_bn = e.target.value; setDemosList(n); }} placeholder="মডার্ন ডিজাইন ও সব মডিউলসহ" className={inputCls} />
                                                </div>
                                                <div>
                                                    <label className="text-sm font-bold text-slate-600 block mb-1">Short Description (EN)</label>
                                                    <input type="text" value={dm.desc_en || ''} onChange={(e) => { const n = [...demosList]; n[idx].desc_en = e.target.value; setDemosList(n); }} placeholder="Modern theme with all modules" className={inputCls} />
                                                </div>
                                            </div>

                                            <div>
                                                <label className="text-sm font-bold text-slate-600 block mb-1">হোমপেজ স্ক্রিনশট / ব্যানার ইমেজ (প্রস্তাবিত 16:9)</label>
                                                <input
                                                    type="file"
                                                    accept="image/*"
                                                    onChange={(e) => uploadMediaFile(e.target.files?.[0], `demo_img_${idx}`, (url) => {
                                                        const n = [...demosList];
                                                        n[idx].image_url = url;
                                                        setDemosList(n);
                                                    })}
                                                    className={inputCls}
                                                />
                                                {uploadingIdx === `demo_img_${idx}` && <span className="text-indigo-600 font-bold block mt-1">ইমেজ আপলোড হচ্ছে...</span>}
                                                {dm.image_url && (
                                                    <div className="mt-2 space-y-1.5">
                                                        <div className="relative rounded-xl overflow-hidden border border-slate-200 bg-white aspect-video">
                                                            <img src={dm.image_url} alt={dm.title_bn || 'Demo preview'} className="w-full h-full object-cover object-top" />
                                                        </div>
                                                        <button
                                                            type="button"
                                                            onClick={() => { const n = [...demosList]; n[idx].image_url = ''; setDemosList(n); }}
                                                            className="text-xs font-bold text-rose-600 hover:underline"
                                                        >
                                                            ছবি সরিয়ে দিন
                                                        </button>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}

                            <button type="button" onClick={saveAllSettings} disabled={saving} className="px-6 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-extrabold inline-flex items-center gap-2">
                                <Save className="w-4 h-4" /><span>{saving ? 'সেভ হচ্ছে...' : 'সংরক্ষণ করুন'}</span>
                            </button>
                        </div>
                    )}

                    {/* TAB 5: REVIEWS & FAQ */}
                    {tab === 'reviews' && (
                        <div className="space-y-6">
                            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 space-y-4">
                                <div className="flex items-center justify-between">
                                    <h2 className="font-extrabold text-sm">কাস্টমার রিভিউ — টেক্সট, ছবি ও ভিডিও ({testimonialsList.length})</h2>
                                    <button type="button" onClick={() => setTestimonialsList([...testimonialsList, { name_bn: '', name_en: '', role_bn: '', role_en: '', district: '', quote_bn: '', quote_en: '', image_url: '', youtube_url: '', video_url: '' }])} className="px-3 py-1.5 rounded-xl bg-indigo-50 text-indigo-700 text-sm font-bold inline-flex items-center gap-1">
                                        <Plus className="w-3.5 h-3.5" /><span>রিভিউ যোগ</span>
                                    </button>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {testimonialsList.map((tm, idx) => (
                                        <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2.5 text-sm">
                                            <div className="flex justify-between"><span className="font-bold text-indigo-600">রিভিউ #{idx + 1}</span><button type="button" onClick={() => setTestimonialsList(testimonialsList.filter((_, i) => i !== idx))} className="text-rose-500"><Trash2 className="w-4 h-4" /></button></div>
                                            <input type="text" value={tm.name_bn} onChange={(e) => { const n = [...testimonialsList]; n[idx].name_bn = e.target.value; setTestimonialsList(n); }} placeholder="নাম" className={inputCls} />
                                            <div className="grid grid-cols-2 gap-2">
                                                <input type="text" value={tm.role_bn} onChange={(e) => { const n = [...testimonialsList]; n[idx].role_bn = e.target.value; setTestimonialsList(n); }} placeholder="প্রতিষ্ঠান ও পদবি" className={inputCls} />
                                                <input type="text" value={tm.district || ''} onChange={(e) => { const n = [...testimonialsList]; n[idx].district = e.target.value; setTestimonialsList(n); }} placeholder="জেলা (যেমন: রাজশাহী)" className={inputCls} />
                                            </div>
                                            <textarea rows={2} value={tm.quote_bn} onChange={(e) => { const n = [...testimonialsList]; n[idx].quote_bn = e.target.value; setTestimonialsList(n); }} placeholder="মতামত..." className={inputCls} />
                                            <div className="grid grid-cols-2 gap-2">
                                                <div><label className="text-sm font-bold text-slate-600">ছবি আপলোড</label><input type="file" accept="image/*" onChange={(e) => uploadMediaFile(e.target.files?.[0], `tm_img_${idx}`, (url) => { const n = [...testimonialsList]; n[idx].image_url = url; setTestimonialsList(n); })} className={inputCls} /></div>
                                                <div><label className="text-sm font-bold text-slate-600">ভিডিও আপলোড</label><input type="file" accept="video/mp4,video/webm" onChange={(e) => uploadMediaFile(e.target.files?.[0], `tm_vid_${idx}`, (url) => { const n = [...testimonialsList]; n[idx].video_url = url; setTestimonialsList(n); })} className={inputCls} /></div>
                                            </div>
                                            <input type="text" value={tm.youtube_url || ''} onChange={(e) => { const n = [...testimonialsList]; n[idx].youtube_url = e.target.value; setTestimonialsList(n); }} placeholder="অথবা YouTube লিংক" className={`${inputCls} font-mono`} />
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 space-y-4">
                                <div className="flex items-center justify-between">
                                    <h2 className="font-extrabold text-sm">প্রশ্নোত্তর (FAQ — {faqsList.length})</h2>
                                    <button type="button" onClick={() => setFaqsList([...faqsList, { q_bn: 'নতুন প্রশ্ন?', q_en: 'New question?', a_bn: '', a_en: '' }])} className="px-3 py-1.5 rounded-xl bg-indigo-50 text-indigo-700 text-sm font-bold inline-flex items-center gap-1">
                                        <Plus className="w-3.5 h-3.5" /><span>প্রশ্ন যোগ</span>
                                    </button>
                                </div>
                                <div className="space-y-3">
                                    {faqsList.map((fq, idx) => (
                                        <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2 text-sm">
                                            <div className="flex justify-between"><span className="font-bold">FAQ #{idx + 1}</span><button type="button" onClick={() => setFaqsList(faqsList.filter((_, i) => i !== idx))} className="text-rose-500"><Trash2 className="w-4 h-4" /></button></div>
                                            <input type="text" value={fq.q_bn} onChange={(e) => { const n = [...faqsList]; n[idx].q_bn = e.target.value; setFaqsList(n); }} placeholder="প্রশ্ন" className={inputCls} />
                                            <textarea rows={2} value={fq.a_bn} onChange={(e) => { const n = [...faqsList]; n[idx].a_bn = e.target.value; setFaqsList(n); }} placeholder="উত্তর" className={inputCls} />
                                        </div>
                                    ))}
                                </div>
                                <button type="button" onClick={saveAllSettings} disabled={saving} className="px-6 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-extrabold inline-flex items-center gap-2">
                                    <Save className="w-4 h-4" /><span>{saving ? 'সেভ হচ্ছে...' : 'সংরক্ষণ করুন'}</span>
                                </button>
                            </div>
                        </div>
                    )}

                    {/* TAB 6: SEO, GOOGLE & TRACKING */}
                    {tab === 'seo' && (
                        <form onSubmit={saveAllSettings} className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 space-y-6">
                            <div>
                                <h2 className="font-extrabold text-base text-slate-900">SEO, Google Analytics, Search Console ও ট্র্যাকিং</h2>
                                <p className="text-xs text-slate-500 mt-0.5">সার্চ র‍্যাঙ্কিং, ইনডেক্সিং ও অ্যাড বুস্ট ট্র্যাকিংয়ের জন্য সম্পূর্ণ সেটআপ</p>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="sm:col-span-2"><label className={labelCls}>SEO Meta Title</label><input type="text" value={form.seo_title} onChange={(e) => setForm({ ...form, seo_title: e.target.value })} className={inputCls} /></div>
                                <div className="sm:col-span-2"><label className={labelCls}>SEO Meta Description</label><textarea rows={2} value={form.seo_description} onChange={(e) => setForm({ ...form, seo_description: e.target.value })} className={inputCls} /></div>
                                <div className="sm:col-span-2"><label className={labelCls}>SEO Keywords (কমা দিয়ে)</label><input type="text" value={form.seo_keywords} onChange={(e) => setForm({ ...form, seo_keywords: e.target.value })} className={inputCls} /></div>

                                <div><label className={labelCls}>Google Analytics 4 ID (GA4)</label><input type="text" value={form.google_analytics_id} onChange={(e) => setForm({ ...form, google_analytics_id: e.target.value })} placeholder="G-XXXXXXXXXX" className={`${inputCls} font-mono`} /></div>
                                <div><label className={labelCls}>Google Tag Manager ID (GTM)</label><input type="text" value={form.google_tag_manager_id} onChange={(e) => setForm({ ...form, google_tag_manager_id: e.target.value })} placeholder="GTM-XXXXXXX" className={`${inputCls} font-mono`} /></div>

                                <div><label className={labelCls}>Search Console Meta Verification Code</label><input type="text" value={form.google_search_console_verification} onChange={(e) => setForm({ ...form, google_search_console_verification: e.target.value })} placeholder="google-site-verification content" className={`${inputCls} font-mono`} /></div>
                                <div><label className={labelCls}>Search Console HTML Filename (ঐচ্ছিক)</label><input type="text" value={form.google_verification_filename} onChange={(e) => setForm({ ...form, google_verification_filename: e.target.value })} placeholder="google123456abcdef.html" className={`${inputCls} font-mono`} /></div>

                                <div className="sm:col-span-2"><label className={labelCls}>Meta / Facebook Pixel ID (বুস্ট ও অ্যাড ট্র্যাকিং — ঐচ্ছিক)</label><input type="text" value={form.facebook_pixel_id} onChange={(e) => setForm({ ...form, facebook_pixel_id: e.target.value })} placeholder="123456789012345" className={`${inputCls} font-mono`} /></div>
                            </div>

                            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 text-xs space-y-1 text-slate-600">
                                <p className="font-bold text-slate-800">অটো-ইনডেক্সিং ফাইল (Google Search Console-এ সাবমিট করার জন্য):</p>
                                <p>Sitemap URL: <code className="font-mono text-indigo-700">/sitemap.xml</code> • Robots.txt: <code className="font-mono text-indigo-700">/robots.txt</code></p>
                            </div>

                            <button type="submit" disabled={saving} className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-extrabold inline-flex items-center gap-2">
                                <Save className="w-4 h-4" />
                                <span>{saving ? 'সেভ হচ্ছে...' : 'SEO ও Google সেটিংস সেভ করুন'}</span>
                            </button>
                        </form>
                    )}

                    {/* TAB: GUIDES */}
                    {tab === 'guides' && (
                        <GuideManager
                            guides={guides}
                            categories={guideCategories}
                            uploadMediaFile={uploadMediaFile}
                            uploadingIdx={uploadingIdx}
                        />
                    )}

                    {/* TAB: MEDIA & PAGES */}
                    {tab === 'media_pages' && (
                        <LandingMediaManager
                            form={form}
                            setForm={setForm}
                            statsList={statsList}
                            setStatsList={setStatsList}
                            heroTabs={heroTabs}
                            setHeroTabs={setHeroTabs}
                            institutionTypes={institutionTypes}
                            setInstitutionTypes={setInstitutionTypes}
                            showcaseTabs={showcaseTabs}
                            setShowcaseTabs={setShowcaseTabs}
                            onboardingSteps={onboardingSteps}
                            setOnboardingSteps={setOnboardingSteps}
                            uploadMediaFile={uploadMediaFile}
                            uploadingIdx={uploadingIdx}
                            saveAllSettings={saveAllSettings}
                            saving={saving}
                        />
                    )}

                    {/* TAB 7: ADMIN ACCOUNT */}
                    {tab === 'account' && (
                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                router.post('/zhadmin/account', accountForm, { preserveScroll: true });
                            }}
                            className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 max-w-lg space-y-4"
                        >
                            <h2 className="font-extrabold text-base text-slate-900">সুপার অ্যাডমিন অ্যাকাউন্ট</h2>
                            <div><label className={labelCls}>নাম</label><input type="text" required value={accountForm.name} onChange={(e) => setAccountForm({ ...accountForm, name: e.target.value })} className={inputCls} /></div>
                            <div><label className={labelCls}>ইমেইল</label><input type="email" required value={accountForm.email} onChange={(e) => setAccountForm({ ...accountForm, email: e.target.value })} className={inputCls} /></div>
                            <div><label className={labelCls}>নতুন পাসওয়ার্ড (পরিবর্তন না করলে খালি রাখুন)</label><input type="password" value={accountForm.password} onChange={(e) => setAccountForm({ ...accountForm, password: e.target.value })} className={inputCls} /></div>
                            <button type="submit" className="px-6 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-extrabold inline-flex items-center gap-2">
                                <Save className="w-4 h-4" /><span>আপডেট করুন</span>
                            </button>
                        </form>
                    )}
                </main>
            </div>
        </div>
    );
}
