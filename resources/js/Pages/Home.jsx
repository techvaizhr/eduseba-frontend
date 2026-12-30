import React, { useEffect, useMemo, useState } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import SiteHeader from '@/Components/SiteHeader';
import SiteFooter from '@/Components/SiteFooter';
import { formatBnDate } from '@/utils/formatBnDate';
import {
    CheckCircle2,
    ExternalLink,
    Phone,
    MessageCircle,
    Send,
    ChevronDown,
    ChevronUp,
    Sparkles,
    GraduationCap,
    Users,
    ShieldCheck,
    Clock,
    CreditCard,
    Fingerprint,
    CalendarClock,
    Landmark,
    Cloud,
    Globe,
    FileSpreadsheet,
    BookOpen,
    Star,
    ArrowRight,
    X,
    CalendarCheck,
    Image as ImageIcon,
    Rocket,
} from 'lucide-react';

const safeJson = (raw, fallback = []) => {
    try {
        const parsed = JSON.parse(raw || '[]');
        return Array.isArray(parsed) ? parsed : fallback;
    } catch {
        return fallback;
    }
};

const ICON_MAP = {
    CalendarClock,
    Fingerprint,
    CreditCard,
    FileSpreadsheet,
    Landmark,
    Sparkles,
    Cloud,
    Globe,
    GraduationCap,
    Users,
    ShieldCheck,
    Clock,
};

export default function Home({ settings = {}, latestGuides = [], seo = {} }) {
    const { flash = {}, errors = {} } = usePage().props;
    const [lang, setLang] = useState('bn');
    const [activeHeroTab, setActiveHeroTab] = useState(0);
    const [heroPaused, setHeroPaused] = useState(false);
    const [heroHovering, setHeroHovering] = useState(false);
    const [activeShowcase, setActiveShowcase] = useState(0);
    const [openFaq, setOpenFaq] = useState(0);
    const [bookModalOpen, setBookModalOpen] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [submittedSuccess, setSubmittedSuccess] = useState(false);

    const tr = (bn, en) => (lang === 'en' ? (en || bn) : (bn || en));
    const tObj = (obj, bnKey, enKey, fallbackEn = '') => {
        if (lang === 'en') return cleanBrand(obj?.[enKey] || fallbackEn || obj?.[bnKey] || '');
        return cleanBrand(obj?.[bnKey] || obj?.[enKey] || '');
    };
    const cleanBrand = (txt) => String(txt || '').replace(/EduSheba/gi, 'EduSeba');

    const brandName = cleanBrand(settings.brand_name || 'EduSeba');
    const phone = settings.contact_phone || '01737-930136';
    const phoneHref = `tel:${String(phone).replace(/[^+\d]/g, '')}`;
    const whatsappClean = String(settings.whatsapp_number || '8801737930136').replace(/[^\d]/g, '');
    const whatsappUrl = `https://wa.me/${whatsappClean}?text=${encodeURIComponent(cleanBrand(settings.whatsapp_default_msg || 'আসসালামু আলাইকুম, আমি EduSeba সফটওয়্যার সম্পর্কে জানতে ও ডেমো দেখতে চাই।'))}`;

    // Hero 4 Tabs (with screenshot image slots editable from /zhadmin)
    const defaultHeroTabs = [
        {
            tab: tr('অটো রুটিন', 'Auto Routine'),
            title: tr('১-ক্লিক অটো ক্লাস রুটিন', '1-Click Auto Class Routine'),
            desc: tr('শিক্ষক, শ্রেণি, শাখা ও রুম অনুযায়ী কনফ্লিক্ট ছাড়াই অটো রুটিন তৈরি এবং পরে ড্র্যাগ-ড্রপ এডিট।', 'Conflict-free automatic class routine by teacher, class, section & room with drag-and-drop editing.'),
            image_url: '',
        },
        {
            tab: tr('হাজিরা', 'Attendance'),
            title: tr('ডিভাইসসহ ও ডিভাইস ছাড়া স্মার্ট হাজিরা', 'Smart Attendance With or Without Device'),
            desc: tr('ZKTeco ডিভাইস দিয়েও হবে, ডিভাইস ছাড়াও হবে — শিক্ষক নিজের প্যানেল/মোবাইল থেকে হাজিরা দেবেন (IP Lock থাকায় প্রক্সি বন্ধ, সিমুলেটর অপশনসহ ও সাথে সাথে অভিভাবকের মোবাইলে SMS)।', 'Works with ZKTeco devices or directly from teacher panel/mobile with IP lock, simulator & instant guardian SMS.'),
            image_url: '',
        },
        {
            tab: tr('অনলাইন ফি ও ভর্তি', 'Online Fee & Admission'),
            title: tr('৫টি পেমেন্ট গেটওয়েসহ অনলাইন ফি ও ভর্তি', 'Online Fee & Admission with 5 Payment Gateways'),
            desc: tr('bKash, SSLCommerz, shurjoPay, aamarPay এবং EPS — অটোমেটিক পেমেন্ট অথবা ফর্ম প্রিন্ট করে অফিসে পেমেন্ট।', 'bKash, SSLCommerz, shurjoPay, aamarPay & EPS — automated online payment or print form to pay at office.'),
            image_url: '',
        },
        {
            tab: tr('AI সহায়তা', 'AI Assistant'),
            title: tr('শিক্ষক ও শিক্ষার্থীর জন্য স্মার্ট AI', 'Smart AI for Teachers & Students'),
            desc: tr('শিক্ষক নিজের প্যানেল থেকে প্রশ্নপত্র তৈরি করতে পারবেন এবং শিক্ষার্থী নিজের প্যানেল থেকে পড়াশোনায় AI-এর সাহায্য নিতে পারবে।', 'Teachers can generate exam questions and students get study assistance right inside their own panels.'),
            image_url: '',
        },
    ];
    const heroTabs = (() => {
        const parsed = safeJson(settings.hero_tabs_json, []);
        return parsed.length > 0 ? parsed : defaultHeroTabs;
    })();

    useEffect(() => {
        if (heroPaused || heroHovering || heroTabs.length <= 1) return;
        const id = setInterval(() => {
            setActiveHeroTab((prev) => (prev + 1) % heroTabs.length);
        }, 3500);
        return () => clearInterval(id);
    }, [heroPaused, heroHovering, heroTabs.length]);

    // Stats Cards
    const defaultStats = [
        { value: '150+', label: tr('সক্রিয় প্রতিষ্ঠান', 'Active Institutions'), desc: tr('স্কুল, কলেজ, কিন্ডারগার্টেন ও মাদ্রাসা', 'Schools, Colleges, Kindergartens & Madrasahs') },
        { value: '45,000+', label: tr('শিক্ষার্থী ম্যানেজড', 'Students Managed'), desc: tr('কোনো শিক্ষার্থী সংখ্যার লিমিট নেই', 'No student count limit') },
        { value: '99.9%', label: tr('সার্ভার আপটাইম', 'Server Uptime'), desc: tr('প্রতিটি প্রতিষ্ঠানের জন্য আলাদা ডাটাবেজ', 'Dedicated database per institution') },
        { value: '24/7', label: tr('ডেডিকেটেড সাপোর্ট', 'Dedicated Support'), desc: tr('ফোন, WhatsApp ও অনলাইন সহায়তা', 'Phone, WhatsApp & online support') },
    ];
    const stats = (() => {
        const parsed = safeJson(settings.stats_json, []);
        return parsed.length > 0 ? parsed : defaultStats;
    })();

    // 4 Institution Types (কিন্ডারগার্টেন, স্কুল, কলেজ, মাদ্রাসা)
    const defaultInstitutionTypes = [
        {
            type: tr('কিন্ডারগার্টেন', 'Kindergarten'),
            problem: tr('ছোট শিশুদের হাজিরা, বেতন ও অভিভাবক যোগাযোগ হাতে সামলানো কঠিন।', 'Managing attendance, fees & parent communication manually for young kids is tough.'),
            solution: tr('দৈনিক হাজিরার সাথে সাথে অভিভাবকের মোবাইলে SMS, সহজ ফি রসিদ, রুটিন ও অনলাইন ভর্তি — সব এক জায়গায়।', 'Instant guardian SMS on attendance, easy fee receipts, routine & online admission in one place.'),
            guide_slug: 'kindergarten-management-software',
            image_url: '',
        },
        {
            type: tr('স্কুল', 'School'),
            problem: tr('অনেক শ্রেণি-শাখার রুটিন, পরীক্ষার ফল ও বকেয়ার হিসাব মেলানো সময়সাপেক্ষ।', 'Managing multi-class routines, exam results & fee dues manually takes hours.'),
            solution: tr('১-ক্লিক অটো রুটিন, ZKTeco বা মোবাইল হাজিরা, পরীক্ষা-ট্যাবুলেশন ও প্রতিটি শিক্ষার্থীর পরিষ্কার বকেয়া হিসাব।', '1-click auto routine, ZKTeco/mobile attendance, exam tabulation & clear student due tracking.'),
            guide_slug: 'school-college-management-software',
            image_url: '',
        },
        {
            type: tr('কলেজ', 'College'),
            problem: tr('বিভাগভিত্তিক শিক্ষার্থী, অনলাইন ভর্তি পেমেন্ট ও স্টাফ পেরোল ব্যবস্থাপনা জটিল।', 'Department-wise students, online admission payments & staff payroll get complex.'),
            solution: tr('অনলাইন ভর্তি ও ৫টি পেমেন্ট গেটওয়ে, আলাদা ফি-বেতন কাঠামো, নোটিশ বোর্ড ও Google Drive অটো-ব্যাকআপ।', 'Online admission with 5 gateways, custom fee/payroll, notice board & Google Drive auto-backup.'),
            guide_slug: 'school-college-management-software',
            image_url: '',
        },
        {
            type: tr('মাদ্রাসা', 'Madrasa'),
            problem: tr('মাদ্রাসার বিভাগ, বেতন-ভাতা ও আলাদা ইসলামিক ওয়েবসাইট থিম সাধারণ সফটওয়্যারে পাওয়া যায় না।', 'Generic software lacks Madrasa departments, custom payroll & an Islamic website theme.'),
            solution: tr('মাদ্রাসার উপযোগী আলাদা ইসলামিক ওয়েবসাইট থিম, কাস্টম জামাত/বিভাগ, কাস্টম ফি-বেতন ও AI প্রশ্ন সহায়তা।', 'Dedicated Madrasa Islamic website theme, custom departments, flexible fees & AI question support.'),
            guide_slug: 'madrasa-management-software',
            image_url: '',
        },
    ];
    const institutionTypes = (() => {
        const parsed = safeJson(settings.institution_types_json, []);
        return parsed.length > 0 ? parsed : defaultInstitutionTypes;
    })();

    // Showcase Tabs ("Software-টা দেখুন")
    const defaultShowcaseTabs = [
        { tab: tr('অ্যাডমিন প্যানেল', 'Admin Panel'), title: tr('সম্পূর্ণ অ্যাডমিন ড্যাশবোর্ড', 'Complete Admin Dashboard'), desc: tr('এক স্ক্রিনেই আজকের হাজিরা, ফি আদায়, বকেয়া ও প্রতিষ্ঠানের সব রিপোর্ট দেখুন।', 'View today’s attendance, fee collection, dues & full institutional reports on one screen.'), alt: 'অ্যাডমিন ড্যাশবোর্ড — স্কুল ম্যানেজমেন্ট সফটওয়্যার EduSeba', caption: 'অ্যাডমিন ড্যাশবোর্ড', image_url: '' },
        { tab: tr('শিক্ষক প্যানেল', 'Teacher Panel'), title: tr('শিক্ষকদের নিজস্ব প্যানেল', 'Dedicated Teacher Panel'), desc: tr('নিজের ক্লাস রুটিন, মোবাইল/IP-লক হাজিরা, প্রশ্নপত্র তৈরি ও AI সহায়তা।', 'Personal class routine, mobile/IP-locked attendance, question paper builder & AI support.'), alt: 'শিক্ষক প্যানেল — স্কুল ম্যানেজমেন্ট সফটওয়্যার EduSeba', caption: 'শিক্ষক প্যানেল', image_url: '' },
        { tab: tr('অভিভাবক-শিক্ষার্থী প্যানেল', 'Student Portal'), title: tr('শিক্ষার্থী ও অভিভাবক পোর্টাল', 'Student & Guardian Portal'), desc: tr('রুটিন, হাজিরার হিসাব, পরীক্ষার ফলাফল, অনলাইন ফি পেমেন্ট ও AI স্টাডি হেল্প।', 'Class routine, attendance logs, exam results, online fee payment & AI study help.'), alt: 'শিক্ষার্থী ও অভিভাবক পোর্টাল — EduSeba', caption: 'শিক্ষার্থী ও অভিভাবক পোর্টাল', image_url: '' },
        { tab: tr('হাজিরা ডিভাইস ও SMS', 'Attendance & SMS'), title: tr('ZKTeco ডিভাইস + তাৎক্ষণিক SMS', 'ZKTeco Device + Instant SMS'), desc: tr('ডিভাইসে পাঞ্চ বা মোবাইল চেক-ইনের সাথে সাথেই অভিভাবকের কাছে SMS পৌঁছে যাবে।', 'Instant SMS alerts to parents on every biometric punch or mobile check-in.'), alt: 'ZKTeco হাজিরা ও SMS অ্যালার্ট — EduSeba', caption: 'হাজিরা ও SMS অ্যালার্ট', image_url: '' },
        { tab: tr('ফি-র রসিদ ও মেমো', 'Fee Invoice'), title: tr('লেজার-ফ্রেন্ডলি ইনভয়েস ও রসিদ', 'Laser-Friendly Fee Invoices'), desc: tr('A4 বা A5 সাইজে পরিষ্কার সাদা-কালো ফি আদায়ের রসিদ ও স্বাক্ষরসহ প্রিন্ট।', 'Clean black-and-white A4/A5 fee receipts with dynamic authorized signatures.'), alt: 'ফি আদায়ের রসিদ ও ইনভয়েস — EduSeba', caption: 'ফি রসিদ ও ইনভয়েস', image_url: '' },
    ];
    const showcaseTabs = (() => {
        const parsed = safeJson(settings.showcase_tabs_json, []);
        return parsed.length > 0 ? parsed : defaultShowcaseTabs;
    })();

    // Features
    const defaultFeatures = [
        { icon: 'Fingerprint', title_bn: 'ডিভাইসসহ ও ডিভাইস ছাড়া হাজিরা', desc_bn: 'ZKTeco মেশিন ছাড়াও শিক্ষক নিজের মোবাইল/প্যানেল থেকে হাজিরা দেবেন; IP Lock থাকায় প্রক্সি বন্ধ ও সিমুলেটর অপশনও রয়েছে।', image_url: '' },
        { icon: 'Landmark', title_bn: 'কাস্টম ফি, বেতন, ভাতা ও হিসাব', desc_bn: 'কোনো ফিক্সড নিয়ম নয় — শ্রেণি/শিক্ষার্থী/শিক্ষক অনুযায়ী আলাদা ফি, বেতন, বোনাস, আদায়ের সময় ডিসকাউন্ট ও bKash/Rocket/Nagad/Cash অ্যাকাউন্টে সম্পূর্ণ হিসাব।', image_url: '' },
        { icon: 'FileSpreadsheet', title_bn: 'পরীক্ষা, প্রশ্নপত্র ও ফলাফল এক ফ্লো-তে', desc_bn: 'নোটিশ দিয়ে পরীক্ষা ঘোষণা, সিস্টেমের ভেতরেই প্রশ্ন তৈরি ও জমা, পরীক্ষার হাজিরা এবং রেজাল্ট প্রকাশ — সব এক জায়গায়।', image_url: '' },
        { icon: 'Sparkles', title_bn: 'শিক্ষক ও শিক্ষার্থীর জন্য AI সহায়তা', desc_bn: 'শিক্ষক প্রশ্নপত্র বানাতে এবং শিক্ষার্থী পড়াশোনায় নিজ নিজ প্যানেল থেকেই AI ব্যবহার করতে পারবে (AI না নিলেও পুরো সফটওয়্যার চলবে)।', image_url: '' },
        { icon: 'CreditCard', title_bn: 'অনলাইন ভর্তি ও পেমেন্ট অপশন', desc_bn: 'bKash, SSLCommerz, shurjoPay, aamarPay, EPS দিয়ে অনলাইন পেমেন্ট অথবা ফর্ম প্রিন্ট করে অফিসে পেমেন্ট — দুটি অপশনই আছে।', image_url: '' },
        { icon: 'Globe', title_bn: 'নিজস্ব ওয়েবসাইট ও থিম (General ও Madrasa)', desc_bn: 'প্রতিষ্ঠানের লোগো ও কালার অনুযায়ী জেনারেল ও মাদ্রাসা থিমসহ ডাইনামিক ওয়েবসাইট।', image_url: '' },
        { icon: 'CalendarClock', title_bn: '১-ক্লিক অটো রুটিন ও এডিট', desc_bn: 'কনফ্লিক্ট ছাড়াই অটোমেটিক ক্লাস রুটিন তৈরি হবে, যা পরে সহজেই পরিবর্তন করা যায়।', image_url: '' },
        { icon: 'Users', title_bn: 'কোনো সংখ্যার লিমিট নাই', desc_bn: 'শিক্ষার্থী, শিক্ষক বা স্টাফ সংখ্যা যতই হোক না কেন, কোনো অতিরিক্ত লিমিট বা লুকানো চার্জ নেই।', image_url: '' },
    ];
    const features = (() => {
        const parsed = safeJson(settings.features_json, []);
        return parsed.length > 0 ? parsed : defaultFeatures;
    })();
    const topFeatures = features.slice(0, 4);
    const otherFeatures = features.slice(4);

    // 3 Onboarding Steps (with real screenshot slots)
    const defaultSteps = [
        { step: '১', title: tr('ডেমো দেখুন ও বুক করুন', 'Explore Demo & Book'), desc: tr('লাইভ ডেমো পরীক্ষা করুন অথবা ফর্ম পূরণ করে আপনার প্রতিষ্ঠানের ধরন জানান।', 'Try the live demo or submit your institution details to book a guided walkthrough.'), image_url: '' },
        { step: '২', title: tr('নিজস্ব ডোমেইন ও আলাদা ডাটাবেজ', 'Custom Domain & Isolated DB'), desc: tr('আপনার প্রতিষ্ঠানের ডোমেইনে আলাদা সুরক্ষিত ডাটাবেজ ও লোগো-কালার সেটআপ করা হবে।', 'We configure your own domain, isolated database, logo & brand theme.'), image_url: '' },
        { step: '৩', title: tr('লাইভ ড্যাশবোর্ডে কাজ শুরু', 'Go Live with Training'), desc: tr('স্টাফ ট্রেনিং ও ডেডিকেটেড সাপোর্টসহ দ্রুত আপনার প্রতিষ্ঠান ডিজিটালভাবে চালু করুন।', 'Launch smoothly with staff training and dedicated ongoing support.'), image_url: '' },
    ];
    const onboardingSteps = (() => {
        const parsed = safeJson(settings.onboarding_steps_json, []);
        return parsed.length > 0 ? parsed : defaultSteps;
    })();

    // Demos (Rule 1.8: only 1 live demo card + 1 "more themes coming / book guided demo" card when 1 demo exists)
    const configuredDemos = safeJson(settings.demos_json, []).filter((d) => d?.url);
    const liveDemos = configuredDemos.length > 0
        ? configuredDemos
        : [{
            title_bn: 'ডেমো ১ — একাডেমিক ও মাদ্রাসা প্যানেল',
            tag_bn: 'Live Demo',
            desc_bn: 'অ্যাডমিন, শিক্ষক ও শিক্ষার্থী প্যানেলসহ সম্পূর্ণ লাইভ সিস্টেম ঘুরে দেখুন।',
            url: settings.demo_url || 'https://demo1.eduseba.site',
            image_url: '',
            panels: ['Admin', 'শিক্ষক', 'শিক্ষার্থী'],
        }];

    // FAQs (filter out pricing questions since pricing is right on page)
    const faqs = safeJson(settings.faqs_json, []).filter((f) => {
        const q = String(f.q_bn || f.q || '');
        return q && !/দাম কত|কত টাকা|pricing|price/i.test(q);
    });

    const testimonials = safeJson(settings.testimonials_json, []);

    const [leadForm, setLeadForm] = useState({
        name: '',
        institution_name: '',
        institution_type: '',
        phone: '',
        email: '',
        student_count: '',
        plan_interest: '',
        message: '',
    });

    const openBooking = (planName = '', instType = '') => {
        setLeadForm((prev) => ({
            ...prev,
            ...(planName ? { plan_interest: planName } : {}),
            ...(instType ? { institution_type: instType } : {}),
        }));
        setBookModalOpen(true);
    };

    const handleLeadSubmit = (e) => {
        e.preventDefault();
        setSubmitting(true);
        router.post('/lead', leadForm, {
            preserveScroll: true,
            onSuccess: () => {
                setSubmittedSuccess(true);
                setBookModalOpen(false);
                setLeadForm({ name: '', institution_name: '', institution_type: '', phone: '', email: '', student_count: '', plan_interest: '', message: '' });
            },
            onFinish: () => setSubmitting(false),
        });
    };

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900 overflow-x-hidden">
            <Head title={seo.title || `${brandName} — স্কুল, কলেজ, কিন্ডারগার্টেন ও মাদ্রাসা ম্যানেজমেন্ট সফটওয়্যার`} />

            {/* 1.1 Sticky Header */}
            <SiteHeader settings={settings} lang={lang} setLang={setLang} onBookDemo={() => openBooking()} isHome />

            {/* 1.2 Hero Section */}
            <section className="relative overflow-hidden lg:bg-gradient-to-br lg:from-slate-950 lg:via-indigo-950 lg:to-slate-900 text-white lg:py-16">
                {/* Desktop Full-Hero Background Image + Transparent Dark Overlay */}
                {settings.hero_image && (
                    <div aria-hidden="true" className="hidden lg:block absolute inset-0 pointer-events-none">
                        <img
                            src={settings.hero_image}
                            alt=""
                            className="w-full h-full object-cover object-center"
                        />
                        <div className="absolute inset-0 bg-gradient-to-br from-slate-950/85 via-indigo-950/80 to-slate-950/90" />
                    </div>
                )}

                <div className="lg:container lg:mx-auto lg:px-4 lg:max-w-7xl relative z-10 lg:space-y-10">
                    {/* Mobile: Badge + Title + Subtitle + CTAs inside Hero Image; Desktop: Top Full-Width Centered Badge & Title */}
                    <div className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 px-4 pt-10 pb-12 lg:p-0 lg:bg-none">
                        {settings.hero_image && (
                            <div aria-hidden="true" className="lg:hidden absolute inset-0 pointer-events-none">
                                <img
                                    src={settings.hero_image}
                                    alt=""
                                    className="w-full h-full object-cover object-center"
                                />
                                <div className="absolute inset-0 bg-gradient-to-br from-slate-950/85 via-indigo-950/80 to-slate-950/90" />
                            </div>
                        )}

                        <div className="relative z-10 space-y-6">
                            {/* Centered Badge & Main Title */}
                            <div className="text-center max-w-5xl mx-auto space-y-4">
                                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-indigo-200 text-sm font-extrabold">
                                    <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
                                    <span>{tr(cleanBrand(settings.hero_badge_bn) || 'স্কুল, কলেজ, কিন্ডারগার্টেন ও মাদ্রাসার জন্য — কোনো সংখ্যার লিমিট নেই', cleanBrand(settings.hero_badge_en) || 'For Schools, Colleges, Kindergartens & Madrasahs — No User Limits')}</span>
                                </span>

                                <h1 className="text-3xl sm:text-5xl font-black leading-tight tracking-tight">
                                    {tr(cleanBrand(settings.hero_title_bn) || 'স্কুল, কলেজ, কিন্ডারগার্টেন ও মাদ্রাসা — সব এক সফটওয়্যারে', cleanBrand(settings.hero_title_en) || 'School, College, Kindergarten & Madrasah — All in One Platform')}
                                </h1>
                            </div>

                            {/* Mobile-only Subtitle + CTAs (stays inside Hero Image on mobile) */}
                            <div className="lg:hidden space-y-5 text-center max-w-xl mx-auto">
                                <p className="text-lg text-slate-200 leading-relaxed">
                                    {tr(cleanBrand(settings.hero_subtitle_bn) || 'অটো রুটিন, হাজিরা ও SMS, অনলাইন ভর্তি ও পেমেন্ট গেটওয়ে এবং হিসাব-নিকাশ — সবকিছু চলবে আপনার নিজের ডোমেইনে।', cleanBrand(settings.hero_subtitle_en) || 'Auto class routine, attendance & SMS, online admission with 5 payment gateways, and complete accounts — on your own domain.')}
                                </p>
                                <div className="flex flex-wrap items-center justify-center gap-3">
                                    <button
                                        type="button"
                                        onClick={() => openBooking()}
                                        className="px-6 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-base shadow-lg inline-flex items-center gap-2 transition"
                                    >
                                        <CalendarCheck className="w-4 h-4" />
                                        <span>{tr('বুক ডেমো', 'Book Demo')}</span>
                                    </button>
                                    <a
                                        href="#demos"
                                        className="px-6 py-3.5 rounded-2xl border border-white/30 hover:bg-white/10 text-white font-extrabold text-base inline-flex items-center gap-2 transition"
                                    >
                                        <ExternalLink className="w-4 h-4" />
                                        <span>{tr('ডেমো দেখুন', 'View Demo')}</span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Desktop 50/50 Split + Mobile Outside-Hero 4-Tab Card */}
                    <div className="bg-slate-50 px-4 pt-6 pb-12 lg:bg-transparent lg:p-0 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                        <div className="hidden lg:block lg:col-span-6 space-y-6 text-left">
                            <p className="text-lg sm:text-xl text-slate-200 leading-relaxed max-w-xl">
                                {tr(cleanBrand(settings.hero_subtitle_bn) || 'অটো রুটিন, হাজিরা ও SMS, অনলাইন ভর্তি ও পেমেন্ট গেটওয়ে এবং হিসাব-নিকাশ — সবকিছু চলবে আপনার নিজের ডোমেইনে।', cleanBrand(settings.hero_subtitle_en) || 'Auto class routine, attendance & SMS, online admission with 5 payment gateways, and complete accounts — on your own domain.')}
                            </p>

                            <div className="flex flex-wrap items-center justify-start gap-3">
                                <button
                                    type="button"
                                    onClick={() => openBooking()}
                                    className="px-6 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-base shadow-lg inline-flex items-center gap-2 transition"
                                >
                                    <CalendarCheck className="w-4 h-4" />
                                    <span>{tr('বুক ডেমো', 'Book Demo')}</span>
                                </button>
                                <a
                                    href="#demos"
                                    className="px-6 py-3.5 rounded-2xl border border-white/30 hover:bg-white/10 text-white font-extrabold text-base inline-flex items-center gap-2 transition"
                                >
                                    <ExternalLink className="w-4 h-4" />
                                    <span>{tr('ডেমো দেখুন', 'View Demo')}</span>
                                </a>
                            </div>
                        </div>

                        {/* Right (Desktop) / Below Hero Image (Mobile): 4 Auto-Cycling Interactive Tabs */}
                        <div className="lg:col-span-6">
                            <div
                                onMouseEnter={() => setHeroHovering(true)}
                                onMouseLeave={() => setHeroHovering(false)}
                                className="bg-slate-900 lg:bg-white/10 lg:backdrop-blur-md border border-slate-800 lg:border-white/15 rounded-3xl p-4 sm:p-5 shadow-2xl space-y-4"
                            >
                                <div className="flex flex-wrap gap-1.5 border-b border-white/10 pb-3">
                                    {heroTabs.map((t, i) => (
                                        <button
                                            key={i}
                                            type="button"
                                            onClick={() => {
                                                setActiveHeroTab(i);
                                                setHeroPaused(true);
                                            }}
                                            className={`px-3.5 py-2 rounded-xl text-sm font-extrabold transition ${activeHeroTab === i ? 'bg-indigo-600 text-white shadow-sm' : 'bg-white/10 text-slate-200 hover:bg-white/20'
                                                }`}
                                        >
                                            {t.tab}
                                        </button>
                                    ))}
                                </div>

                                {(() => {
                                    const cur = heroTabs[activeHeroTab] || heroTabs[0];
                                    return (
                                        <div className="space-y-3">
                                            {cur.image_url ? (
                                                <div className="aspect-video rounded-2xl overflow-hidden bg-slate-900/90 border border-white/10">
                                                    <img src={cur.image_url} alt={cur.alt || `${cur.title} — স্কুল ম্যানেজমেন্ট সফটওয়্যার ${brandName}`} className="w-full h-full object-cover object-top" />
                                                </div>
                                            ) : (
                                                <div className="rounded-2xl bg-slate-900/80 border border-white/10 p-6 sm:p-8 flex items-start gap-4">
                                                    <div className="w-12 h-12 rounded-2xl bg-indigo-600/30 border border-indigo-400/40 text-indigo-300 flex items-center justify-center shrink-0">
                                                        <Sparkles className="w-6 h-6" />
                                                    </div>
                                                    <div className="space-y-1.5 text-left">
                                                        <h3 className="font-extrabold text-lg text-white">{cur.title}</h3>
                                                        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">{cur.desc}</p>
                                                    </div>
                                                </div>
                                            )}
                                            {cur.image_url && (
                                                <div className="px-1 space-y-1">
                                                    <h3 className="font-extrabold text-lg text-white">{cur.title}</h3>
                                                    <p className="text-sm sm:text-base text-slate-300 leading-relaxed">{cur.desc}</p>
                                                </div>
                                            )}
                                        </div>
                                    );
                                })()}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 1.3 Stats Strip + No Limit Highlight */}
            <section className="container mx-auto px-4 max-w-7xl -mt-7 relative z-10 space-y-4">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                    {stats.map((s, idx) => (
                        <div key={idx} className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/90 shadow-md/30 space-y-1">
                            <p className="text-2xl sm:text-3xl font-black text-indigo-700 tabular-nums">{s.value}</p>
                            <p className="text-base font-extrabold text-slate-900">{tObj(s, 'label_bn', 'label_en', s.label) || s.label}</p>
                            <p className="text-sm text-slate-500">{s.desc || defaultStats[idx]?.desc || ''}</p>
                        </div>
                    ))}
                </div>
                <div className="rounded-2xl bg-indigo-50 border border-indigo-200 px-5 py-3.5 text-center text-sm sm:text-base font-extrabold text-indigo-950">
                    {tr('কোনো সংখ্যার লিমিট নাই — শিক্ষার্থী, শিক্ষক বা স্টাফ যতই বাড়ুক না কেন, মাসিক বা বার্ষিক দাম বাড়বে না।', 'No student, teacher, or staff limits — your monthly or annual price never increases as you grow.')}
                </div>
            </section>

            {/* 1.4 Institution Types: কিন্ডারগার্টেন, স্কুল, কলেজ, মাদ্রাসা */}
            <section id="institution-types" className="py-14 container mx-auto px-4 max-w-7xl">
                <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
                    <span className="px-3.5 py-1 rounded-full bg-indigo-50 text-indigo-700 font-extrabold text-sm">{tr('কোন কোন প্রতিষ্ঠান ম্যানেজ করা যাবে', 'Institutions We Serve')}</span>
                    <h2 className="text-2xl sm:text-4xl font-black text-slate-900">{tr('আপনার প্রতিষ্ঠানের ধরন অনুযায়ী সম্পূর্ণ সমাধান', 'Tailored Solutions for Every Institution')}</h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {institutionTypes.map((inst, idx) => (
                        <div key={idx} className="bg-white rounded-3xl border border-slate-200/90 shadow-xs hover:shadow-xl transition overflow-hidden flex flex-col">
                            <div className="aspect-video bg-slate-100 overflow-hidden">
                                {inst.image_url ? (
                                    <img src={inst.image_url} alt={inst.alt || `${inst.type} ম্যানেজমেন্ট সফটওয়্যার ${brandName}`} loading="lazy" className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full bg-gradient-to-br from-slate-900 to-indigo-950 flex flex-col items-center justify-center text-white p-4 text-center">
                                        <GraduationCap className="w-8 h-8 text-indigo-300 mb-1" />
                                        <span className="font-black text-base">{inst.type}</span>
                                    </div>
                                )}
                            </div>
                            <div className="p-5 flex-1 flex flex-col justify-between space-y-3 text-left">
                                <div className="space-y-2.5">
                                    <h3 className="text-xl font-black text-slate-900">{inst.type}</h3>
                                    <p className="text-sm font-bold text-rose-700 bg-rose-50 px-3 py-2 rounded-xl">{inst.problem}</p>
                                    <p className="text-base text-slate-600 leading-relaxed">{inst.solution}</p>
                                </div>
                                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-sm font-extrabold">
                                    <Link href={`/${inst.guide_slug || 'guide'}`} className="text-indigo-600 hover:underline">{tr('বিস্তারিত জানুন →', 'Learn More →')}</Link>
                                    <button type="button" onClick={() => openBooking('', inst.type)} className="text-slate-700 hover:text-indigo-600">{tr('ডেমো দেখুন', 'Book Demo')}</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* 1.5 Software Showcase ("Software-টা দেখুন") */}
            <section id="software-showcase" className="py-14 bg-white border-y border-slate-200/80">
                <div className="container mx-auto px-4 max-w-7xl space-y-8">
                    <div className="text-center max-w-2xl mx-auto space-y-2">
                        <span className="px-3.5 py-1 rounded-full bg-indigo-50 text-indigo-700 font-extrabold text-sm">{tr('লাইভ প্যানেল প্রিভিউ', 'Live Panel Preview')}</span>
                        <h2 className="text-2xl sm:text-4xl font-black text-slate-900">সফটওয়্যারটা দেখুন</h2>
                    </div>

                    <div className="flex flex-wrap justify-center gap-2">
                        {showcaseTabs.map((t, i) => (
                            <button
                                key={i}
                                type="button"
                                onClick={() => setActiveShowcase(i)}
                                className={`px-4 py-2 rounded-xl text-sm sm:text-base font-extrabold transition ${activeShowcase === i ? 'bg-indigo-600 text-white shadow-sm' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                                    }`}
                            >
                                {t.tab}
                            </button>
                        ))}
                    </div>

                    {(() => {
                        const cur = showcaseTabs[activeShowcase] || showcaseTabs[0];
                        return (
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center bg-slate-50 rounded-3xl p-5 sm:p-8 border border-slate-200/80">
                                {cur.image_url ? (
                                    <>
                                        <div className="lg:col-span-8 space-y-2">
                                            <div className="aspect-video rounded-2xl overflow-hidden bg-slate-900 border border-slate-200">
                                                <img src={cur.image_url} alt={cur.alt || `${cur.title} — স্কুল ম্যানেজমেন্ট সফটওয়্যার ${brandName}`} loading="lazy" className="w-full h-full object-cover object-top" />
                                            </div>
                                            {cur.caption && <p className="text-sm text-slate-500 text-center font-semibold">{cur.caption}</p>}
                                        </div>
                                        <div className="lg:col-span-4 space-y-3 text-left">
                                            <span className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 text-sm font-extrabold inline-block">{cur.tab}</span>
                                            <h3 className="text-2xl font-black text-slate-900">{cur.title}</h3>
                                            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">{cur.desc}</p>
                                        </div>
                                    </>
                                ) : (
                                    <div className="lg:col-span-12 flex flex-col sm:flex-row items-start sm:items-center gap-5 text-left">
                                        <div className="w-14 h-14 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
                                            <GraduationCap className="w-7 h-7" />
                                        </div>
                                        <div className="space-y-2">
                                            <span className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 text-sm font-extrabold inline-block">{cur.tab}</span>
                                            <h3 className="text-2xl font-black text-slate-900">{cur.title}</h3>
                                            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-3xl">{cur.desc}</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        );
                    })()}
                </div>
            </section>

            {/* 1.6 Features Section (Top 4 Large + Remaining Small, Left-Aligned, 2-3 Brand Colors) */}
            <section id="features" className="py-14 container mx-auto px-4 max-w-7xl space-y-8">
                <div className="text-center max-w-2xl mx-auto space-y-2">
                    <span className="px-3.5 py-1 rounded-full bg-indigo-50 text-indigo-700 font-extrabold text-sm">{tr('সকল প্রয়োজনীয় মডিউল', 'Core Modules')}</span>
                    <h2 className="text-2xl sm:text-4xl font-black text-slate-900">{tr(`কেন আপনার প্রতিষ্ঠানের জন্য ${brandName} সেরা?`, `Why ${brandName} Fits Your Institution`)}</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {topFeatures.map((f, idx) => {
                        const Icon = ICON_MAP[f.icon] || Sparkles;
                        return (
                            <div key={idx} className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-xs hover:shadow-lg transition space-y-4 text-left">
                                {f.image_url && (
                                    <img src={f.image_url} alt={f.title_bn} loading="lazy" className="w-full h-44 object-cover rounded-2xl border border-slate-100" />
                                )}
                                <div className="flex items-start gap-3.5">
                                    <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${idx % 2 === 0 ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-white'}`}>
                                        <Icon className="w-5 h-5" />
                                    </div>
                                    <div className="space-y-1.5">
                                        <h3 className="font-extrabold text-lg sm:text-xl text-slate-900">{tObj(f, 'title_bn', 'title_en')}</h3>
                                        <p className="text-base text-slate-600 leading-relaxed">{tObj(f, 'desc_bn', 'desc_en')}</p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {otherFeatures.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {otherFeatures.map((f, idx) => {
                            const Icon = ICON_MAP[f.icon] || Sparkles;
                            return (
                                <div key={idx} className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs space-y-2.5 text-left">
                                    <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center">
                                        <Icon className="w-5 h-5" />
                                    </div>
                                    <h3 className="font-extrabold text-lg text-slate-900">{tObj(f, 'title_bn', 'title_en')}</h3>
                                    <p className="text-base text-slate-600 leading-relaxed">{tObj(f, 'desc_bn', 'desc_en')}</p>
                                </div>
                            );
                        })}
                    </div>
                )}
            </section>

            {/* 1.7 Onboarding 3 Steps (with real screenshot slots) */}
            <section className="py-14 bg-slate-950 text-white">
                <div className="container mx-auto px-4 max-w-7xl space-y-8">
                    <div className="text-center max-w-2xl mx-auto space-y-2">
                        <span className="px-3.5 py-1 rounded-full bg-white/10 text-indigo-200 font-extrabold text-sm">{tr('সহজ শুরু', 'Easy Onboarding')}</span>
                        <h2 className="text-2xl sm:text-4xl font-black">{tr('কীভাবে শুরু করবেন', 'How to Get Started')}</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {onboardingSteps.map((st, idx) => (
                            <div key={idx} className="bg-white text-slate-900 rounded-3xl p-6 border border-slate-200 shadow-xl space-y-4 text-left">
                                {st.image_url && (
                                    <div className="aspect-video rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
                                        <img src={st.image_url} alt={st.alt || `${st.title} — ${brandName}`} loading="lazy" className="w-full h-full object-cover" />
                                    </div>
                                )}
                                <div className="space-y-2">
                                    <span className="inline-block px-3 py-0.5 rounded-full bg-indigo-50 text-indigo-700 font-extrabold text-sm">ধাপ {['১', '২', '৩'][idx] || st.step}</span>
                                    <h3 className="text-xl font-extrabold text-slate-900">{st.title}</h3>
                                    <p className="text-base text-slate-600 leading-relaxed">{st.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 1.8 Demo Section (Rule: 1 live demo + 1 "more themes coming / book demo" card if only 1 live) */}
            <section id="demos" className="py-14 bg-slate-100/70 border-y border-slate-200/80">
                <div className="container mx-auto px-4 max-w-7xl space-y-8">
                    <div className="text-center max-w-2xl mx-auto space-y-2">
                        <span className="px-3.5 py-1 rounded-full bg-indigo-100 text-indigo-700 font-extrabold text-sm">{tr('লাইভ ডেমো', 'Live Demo')}</span>
                        <h2 className="text-2xl sm:text-4xl font-black text-slate-900">{tr('লাইভ সফটওয়্যার ঘুরে দেখুন', 'Explore the Live Software')}</h2>
                    </div>

                    <div className={`grid gap-6 ${liveDemos.length === 1 ? 'grid-cols-1 lg:grid-cols-12' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'}`}>
                        {liveDemos.map((dm, idx) => (
                            <a
                                key={idx}
                                href={dm.url}
                                target="_blank"
                                rel="noreferrer"
                                className={`group bg-white rounded-3xl border border-slate-200 shadow-xs hover:shadow-xl transition overflow-hidden flex flex-col ${liveDemos.length === 1 ? 'lg:col-span-7' : ''}`}
                            >
                                <div className="bg-slate-900 px-4 py-2 flex items-center justify-between text-[11px] font-mono text-slate-300">
                                    <span>{String(dm.url || '').replace(/^https?:\/\//, '')}</span>
                                    <ExternalLink className="w-3.5 h-3.5" />
                                </div>
                                <div className="bg-slate-100 overflow-hidden">
                                    {dm.image_url ? (
                                        <img src={dm.image_url} alt={dm.title_bn} loading="lazy" className="w-full h-auto block" />
                                    ) : (
                                        <div className="aspect-video bg-gradient-to-br from-slate-900 to-indigo-950 text-white flex flex-col items-center justify-center p-6 text-center">
                                            <GraduationCap className="w-10 h-10 text-indigo-300 mb-2" />
                                            <span className="font-black text-base">{dm.title_bn}</span>
                                        </div>
                                    )}
                                </div>
                                <div className="p-5 flex-1 flex flex-col justify-between space-y-3 text-left">
                                    <div>
                                        <h3 className="font-black text-xl text-slate-900 group-hover:text-indigo-600 transition">{tObj(dm, 'title_bn', 'title_en')}</h3>
                                        {(dm.desc_bn || dm.desc_en) && <p className="text-base text-slate-600 mt-1">{tObj(dm, 'desc_bn', 'desc_en')}</p>}
                                    </div>
                                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
                                        <div className="flex flex-wrap gap-1.5">
                                            {['অ্যাডমিন', 'শিক্ষক', 'শিক্ষার্থী'].map((p) => (
                                                <span key={p} className="px-3 py-0.5 rounded-full bg-slate-100 text-slate-700 text-xs font-bold">{p} প্যানেল</span>
                                            ))}
                                        </div>
                                        <span className="text-sm font-extrabold text-indigo-600 inline-flex items-center gap-1">লাইভ দেখুন <ExternalLink className="w-4 h-4" /></span>
                                    </div>
                                </div>
                            </a>
                        ))}

                        {liveDemos.length === 1 && (
                            <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-dashed border-indigo-300 flex flex-col justify-between space-y-5 text-left">
                                <div className="space-y-3">
                                    <span className="px-3.5 py-1 rounded-full bg-indigo-50 text-indigo-700 text-sm font-extrabold inline-block">আরও থিম আসছে</span>
                                    <h3 className="text-2xl font-black text-slate-900">গাইডসহ পার্সোনাল ডেমো বুক করুন</h3>
                                    <p className="text-base text-slate-600 leading-relaxed">
                                        বর্তমানে জেনারেল ও মাদ্রাসা থিম প্রস্তুত রয়েছে এবং কিন্ডারগার্টেনসহ নতুন থিমের কাজ চলছে। আমাদের টিমের কাছ থেকে সরাসরি আপনার প্রতিষ্ঠানের উপযোগী ডেমো বুঝে নিন।
                                    </p>
                                </div>
                                <div className="flex flex-wrap gap-3">
                                    <button type="button" onClick={() => openBooking()} className="px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-extrabold">
                                        বুক ডেমো
                                    </button>
                                    <Link href="/guide" className="px-5 py-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-800 text-sm font-extrabold">
                                        গাইড পড়ুন →
                                    </Link>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* 1.9 Comparison (BEFORE Pricing) */}
            <section className="py-14 container mx-auto px-4 max-w-6xl space-y-8">
                <div className="text-center max-w-2xl mx-auto space-y-2">
                    <span className="px-3.5 py-1 rounded-full bg-indigo-50 text-indigo-700 font-extrabold text-sm">{tr('পার্থক্য দেখুন', 'See the Difference')}</span>
                    <h2 className="text-2xl sm:text-4xl font-black text-slate-900">{tr(`হাতে লেখা খাতা বনাম ${brandName}`, `Paper Registers vs ${brandName}`)}</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-white rounded-3xl p-6 border border-rose-200 space-y-4 text-left">
                        {settings.comparison_old_image && (
                            <div className="aspect-video rounded-2xl overflow-hidden bg-rose-50 border border-rose-100">
                                <img src={settings.comparison_old_image} alt="কাগজ-খাতা পদ্ধতি" loading="lazy" className="w-full h-full object-cover" />
                            </div>
                        )}
                        <h3 className="text-xl font-black text-rose-800">পুরনো খাতা ও রেজিস্টার পদ্ধতি</h3>
                        <ul className="space-y-2.5 text-base text-slate-600 list-disc pl-5">
                            <li>হাজিরা খাতায় লেখা ও অভিভাবকদের আলাদাভাবে জানানো সময়সাপেক্ষ</li>
                            <li>বকেয়া ফি ও খরচের হিসাব মেলানো কঠিন, ভুল হওয়ার ঝুঁকি</li>
                            <li>পুরনো তথ্য বা ব্যাকআপ নষ্ট হওয়ার ভয়</li>
                        </ul>
                    </div>

                    <div className="bg-white rounded-3xl p-6 border-2 border-indigo-600 space-y-4 text-left shadow-md">
                        {settings.comparison_new_image && (
                            <div className="aspect-video rounded-2xl overflow-hidden bg-indigo-50 border border-indigo-100">
                                <img src={settings.comparison_new_image} alt="EduSeba ডিজিটাল পদ্ধতি" loading="lazy" className="w-full h-full object-cover" />
                            </div>
                        )}
                        <h3 className="text-xl font-black text-indigo-900">{brandName} ডিজিটাল পদ্ধতি</h3>
                        <ul className="space-y-2.5 text-base text-slate-700">
                            <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-1" /> <span>হাজিরার সাথে সাথেই অভিভাবকের মোবাইলে অটো SMS</span></li>
                            <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-1" /> <span>প্রতিটি টাকা, বকেয়া ও অ্যাকাউন্টের নিখুঁত হিসাব</span></li>
                            <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-1" /> <span>প্রতিদিন Google Drive-এ অটোমেটিক নিরাপদ ব্যাকআপ</span></li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* 1.10 Pricing Section (৳2,000/month, ৳20,000/year, AI Add-on placeholder) */}
            <section id="pricing" className="py-14 bg-white border-y border-slate-200/80">
                <div className="container mx-auto px-4 max-w-6xl space-y-8">
                    <div className="text-center max-w-2xl mx-auto space-y-2">
                        <span className="px-3.5 py-1 rounded-full bg-indigo-50 text-indigo-700 font-extrabold text-sm">{tr('সহজ ও স্বচ্ছ মূল্য', 'Simple & Transparent Pricing')}</span>
                        <h2 className="text-2xl sm:text-4xl font-black text-slate-900">{tr('সব সার্ভিস এক প্যাকেজে — কোনো লিমিট নেই', 'All Modules in One Plan — Zero Limits')}</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
                        {/* Monthly */}
                        <div className="bg-slate-50 rounded-3xl p-6 border border-slate-200 flex flex-col justify-between space-y-6 text-left">
                            <div className="space-y-3">
                                <span className="inline-block px-3 py-1 rounded-full bg-slate-200 text-slate-800 text-xs font-extrabold">মাসিক প্যাকেজ</span>
                                <div>
                                    <span className="text-4xl font-black text-slate-900">৳2,000</span>
                                    <span className="text-sm font-bold text-slate-500"> / মাস</span>
                                </div>
                                <ul className="space-y-2.5 text-base text-slate-700 pt-2">
                                    <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-1" /> <span>শিক্ষার্থী, শিক্ষক ও স্টাফের কোনো লিমিট নেই</span></li>
                                    <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-1" /> <span>সব মূল মডিউল, ওয়েবসাইট ও অনলাইন ভর্তি</span></li>
                                    <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-1" /> <span>নিজস্ব ডোমেইন ও আলাদা ডাটাবেজ</span></li>
                                </ul>
                            </div>
                            <button type="button" onClick={() => openBooking('Monthly')} className="w-full py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-base transition">
                                মাসিক প্যাকেজ নিন
                            </button>
                        </div>

                        {/* Yearly */}
                        <div className="bg-indigo-950 text-white rounded-3xl p-6 border-2 border-indigo-500 shadow-xl flex flex-col justify-between space-y-6 text-left relative">
                            <div className="space-y-3">
                                <span className="inline-block px-3 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-black">সেরা অফার • ২ মাস ছাড়</span>
                                <div>
                                    <span className="text-4xl font-black text-white">৳20,000</span>
                                    <span className="text-base font-bold text-indigo-200"> / বছর</span>
                                    <p className="text-sm text-indigo-200 mt-1 font-bold">মাসে গড়ে মাত্র ৳1,667/মাস</p>
                                </div>
                                <ul className="space-y-2.5 text-base text-indigo-100 pt-2">
                                    <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-1" /> <span>মাসিক প্যাকেজের সব সুবিধা</span></li>
                                    <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-1" /> <span>একসাথে 2 মাসের (৳4,000) সরাসরি সাশ্রয়</span></li>
                                    <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-1" /> <span>অগ্রাধিকারভিত্তিক সাপোর্ট ও সেটআপ</span></li>
                                </ul>
                            </div>
                            <button type="button" onClick={() => openBooking('Yearly')} className="w-full py-3 rounded-2xl bg-indigo-500 hover:bg-indigo-400 text-white font-extrabold text-base transition">
                                বার্ষিক প্যাকেজ নিন
                            </button>
                        </div>

                        {/* AI Add-on */}
                        <div className="bg-slate-50 rounded-3xl p-6 border border-slate-200 flex flex-col justify-between space-y-6 text-left">
                            <div className="space-y-3">
                                <span className="inline-block px-3 py-1 rounded-full bg-indigo-100 text-indigo-800 text-xs font-extrabold">AI অ্যাড-অন (ঐচ্ছিক)</span>
                                <div>
                                    <span className="text-2xl font-black text-slate-900">{settings.ai_price_note || 'আলাদা খরচ (শুধু নিলে)'}</span>
                                </div>
                                <ul className="space-y-2.5 text-base text-slate-700 pt-2">
                                    <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-1" /> <span>AI ছাড়াও পুরো সফটওয়্যার স্বাভাবিকভাবে চলবে</span></li>
                                    <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-1" /> <span>শুধুমাত্র AI ব্যবহার করতে চাইলে ক্রেডিট নেওয়া যাবে</span></li>
                                </ul>
                            </div>
                            <button type="button" onClick={() => openBooking('AI Add-on')} className="w-full py-3 rounded-2xl border border-indigo-600 text-indigo-700 hover:bg-indigo-50 font-extrabold text-base transition">
                                বিস্তারিত জানুন
                            </button>
                        </div>
                    </div>

                    <div className="text-center text-sm text-slate-500 space-y-1">
                        <p>{settings.sms_cost_note || 'SMS ও ডোমেইন/সেটআপ চার্জ সম্পর্কিত বিস্তারিত তথ্য যোগাযোগ করলে জানানো হবে।'}</p>
                        {settings.setup_cost_note && <p>{settings.setup_cost_note}</p>}
                    </div>
                </div>
            </section>

            {/* 1.11 Reviews Section */}
            {testimonials.length > 0 && (
                <section id="reviews" className="py-14 container mx-auto px-4 max-w-7xl space-y-8">
                    <div className="text-center max-w-2xl mx-auto space-y-2">
                        <span className="px-3.5 py-1 rounded-full bg-indigo-50 text-indigo-700 font-extrabold text-sm">{tr('গ্রাহকদের মতামত', 'Testimonials')}</span>
                        <h2 className="text-2xl sm:text-4xl font-black text-slate-900">{tr('প্রতিষ্ঠান প্রধানরা কী বলছেন', 'What Institution Heads Say')}</h2>
                    </div>
                    <div className="flex flex-wrap justify-center gap-5">
                        {testimonials.map((tm, idx) => (
                            <div key={idx} className="w-full md:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)] bg-white rounded-3xl p-6 border border-slate-200/90 shadow-xs space-y-4 text-left">
                                <div className="flex items-center gap-1 text-amber-400">
                                    {[1, 2, 3, 4, 5].map((s) => <Star key={s} className="w-4 h-4 fill-amber-400" />)}
                                </div>
                                <p className="text-base text-slate-700 leading-relaxed">“{tObj(tm, 'quote_bn', 'quote_en')}”</p>
                                <div className="flex items-center gap-3 pt-2 border-t border-slate-100">
                                    {tm.image_url ? (
                                        <img src={tm.image_url} alt={tObj(tm, 'name_bn', 'name_en')} className="w-11 h-11 rounded-full object-cover border border-slate-200 shrink-0" />
                                    ) : (
                                        <div className="w-11 h-11 rounded-full bg-indigo-100 text-indigo-700 font-black flex items-center justify-center shrink-0">
                                            {(tObj(tm, 'name_bn', 'name_en') || 'U').slice(0, 1)}
                                        </div>
                                    )}
                                    <div className="min-w-0">
                                        <p className="font-extrabold text-base text-slate-900 truncate">{tObj(tm, 'name_bn', 'name_en')}</p>
                                        <p className="text-sm text-slate-500 truncate">{tObj(tm, 'role_bn', 'role_en')}{tm.district ? ` • ${tm.district}` : ''}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* 1.12 Latest Guides Section */}
            <section id="guides" className="py-14 bg-white border-y border-slate-200/80">
                <div className="container mx-auto px-4 max-w-7xl space-y-8">
                    <div className="text-center max-w-2xl mx-auto space-y-2">
                        <span className="px-3.5 py-1 rounded-full bg-indigo-50 text-indigo-700 font-extrabold text-sm">{tr('গাইড ও নির্দেশিকা', 'Guides & Resources')}</span>
                        <h2 className="text-2xl sm:text-4xl font-black text-slate-900">{tr('সফটওয়্যার ও প্রতিষ্ঠান পরিচালনা গাইড', 'Software & Institution Guides')}</h2>
                    </div>

                    {latestGuides.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {latestGuides.map((g) => (
                                <Link key={g.id} href={`/${g.slug}`} className="group bg-slate-50 rounded-3xl border border-slate-200/80 overflow-hidden hover:shadow-xl transition flex flex-col text-left">
                                    <div className="aspect-video bg-slate-200 relative overflow-hidden">
                                        {g.cover_image ? (
                                            <img src={g.cover_image} alt={g.cover_alt || g.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                        ) : (
                                            <div className="w-full h-full bg-slate-900 flex items-center justify-center text-indigo-300"><BookOpen className="w-9 h-9" /></div>
                                        )}
                                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-900/80 text-white text-xs font-extrabold">{g.category}</span>
                                    </div>
                                    <div className="p-5 flex-1 flex flex-col justify-between space-y-2">
                                        {g.published_at && <p className="text-xs font-bold text-slate-500">{formatBnDate(g.published_at)}</p>}
                                        <h3 className="font-extrabold text-lg text-slate-900 group-hover:text-indigo-600 transition">{g.title}</h3>
                                        {g.excerpt && <p className="text-base text-slate-600 line-clamp-2">{g.excerpt}</p>}
                                        <span className="text-sm font-extrabold text-indigo-600 inline-flex items-center gap-1 pt-2">বিস্তারিত পড়ুন <ArrowRight className="w-4 h-4" /></span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    ) : (
                        <p className="text-center text-base text-slate-500">গাইড লেখাগুলো অ্যাডমিন থেকে প্রকাশিত হলে এখানে দেখাবে।</p>
                    )}

                    <div className="text-center">
                        <Link href="/guide" className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-base transition">
                            <span>সব গাইড দেখুন</span>
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* 1.13 FAQ Section (60% Questions Left, 40% Sticky Contact Card Right) */}
            {faqs.length > 0 && (
                <section id="faq" className="py-14 container mx-auto px-4 max-w-6xl space-y-8">
                    <div className="text-center max-w-2xl mx-auto space-y-2">
                        <span className="px-3.5 py-1 rounded-full bg-indigo-50 text-indigo-700 font-extrabold text-sm">{tr('সাধারণ প্রশ্নোত্তর', 'FAQ')}</span>
                        <h2 className="text-2xl sm:text-4xl font-black text-slate-900">{tr('আপনার মনে থাকা কিছু প্রশ্ন', 'Frequently Asked Questions')}</h2>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                        <div className="lg:col-span-7 space-y-3">
                            {faqs.map((fq, idx) => (
                                <div key={idx} className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
                                    <button
                                        type="button"
                                        onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                                        className="w-full px-5 py-4 text-left font-extrabold text-base sm:text-lg text-slate-900 flex items-center justify-between gap-3"
                                    >
                                        <span>{tObj(fq, 'q_bn', 'q_en')}</span>
                                        {openFaq === idx ? <ChevronUp className="w-4 h-4 shrink-0" /> : <ChevronDown className="w-4 h-4 shrink-0" />}
                                    </button>
                                    {openFaq === idx && (
                                        <div className="px-5 pb-4 text-base text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                                            {tObj(fq, 'a_bn', 'a_en')}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>

                        <div className="lg:col-span-5 lg:sticky lg:top-20 bg-slate-950 text-white rounded-3xl p-6 space-y-4 text-left">
                            <h3 className="text-xl font-black">{tr('আরও প্রশ্ন আছে?', 'Still Have Questions?')}</h3>
                            <p className="text-base text-slate-300 leading-relaxed">{tr('সরাসরি কথা বলে আপনার প্রতিষ্ঠানের চাহিদা ও সেটআপ সম্পর্কে জেনে নিন।', 'Talk to us directly to discuss your institution needs and setup.')}</p>
                            <div className="space-y-2.5 pt-1">
                                <a href={whatsappUrl} target="_blank" rel="noreferrer" className="w-full py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-base flex items-center justify-center gap-2">
                                    <MessageCircle className="w-4 h-4" /> <span>{tr('WhatsApp করুন', 'Chat on WhatsApp')}</span>
                                </a>
                                <a href={phoneHref} className="w-full py-3 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-extrabold text-base flex items-center justify-center gap-2">
                                    <Phone className="w-4 h-4" /> <span>{phone}</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* 1.14 Demo Booking Form */}
            <section id="book-demo" className="py-14 bg-indigo-950 text-white">
                <div className="container mx-auto px-4 max-w-4xl">
                    <div className="bg-white text-slate-900 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-5">
                        <div className="text-center space-y-1">
                            <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-extrabold">ফ্রি ডেমো বুকিং</span>
                            <h2 className="text-xl sm:text-3xl font-black text-slate-900">আপনার প্রতিষ্ঠানের জন্য ডেমো বুক করুন</h2>
                        </div>

                        {(flash?.success || submittedSuccess) && (
                            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-bold">
                                {flash?.success || 'আপনার বুকিং তথ্য সফলভাবে পাঠানো হয়েছে!'}
                            </div>
                        )}

                        <form onSubmit={handleLeadSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-base">
                            <div>
                                <label className="block font-bold text-slate-700 mb-1">আপনার নাম *</label>
                                <input type="text" required value={leadForm.name} onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 font-semibold" />
                                {errors.name && <p className="text-rose-600 text-xs mt-1">{errors.name}</p>}
                            </div>
                            <div>
                                <label className="block font-bold text-slate-700 mb-1">মোবাইল নম্বর *</label>
                                <input type="tel" required value={leadForm.phone} onChange={(e) => setLeadForm({ ...leadForm, phone: e.target.value })} placeholder="017XXXXXXXX" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 font-mono font-bold" />
                            </div>
                            <div>
                                <label className="block font-bold text-slate-700 mb-1">প্রতিষ্ঠানের ধরন *</label>
                                <select required value={leadForm.institution_type} onChange={(e) => setLeadForm({ ...leadForm, institution_type: e.target.value })} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 font-semibold">
                                    <option value="">নির্বাচন করুন</option>
                                    <option value="কিন্ডারগার্টেন">কিন্ডারগার্টেন</option>
                                    <option value="স্কুল">স্কুল</option>
                                    <option value="কলেজ">কলেজ</option>
                                    <option value="মাদ্রাসা">মাদ্রাসা</option>
                                </select>
                            </div>
                            <div>
                                <label className="block font-bold text-slate-700 mb-1">প্রতিষ্ঠানের নাম *</label>
                                <input type="text" required value={leadForm.institution_name} onChange={(e) => setLeadForm({ ...leadForm, institution_name: e.target.value })} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 font-semibold" />
                            </div>
                            <div>
                                <label className="block font-bold text-slate-700 mb-1">শিক্ষার্থী সংখ্যা (আনুমানিক — দাম সবার জন্য একই)</label>
                                <input type="text" value={leadForm.student_count} onChange={(e) => setLeadForm({ ...leadForm, student_count: e.target.value })} placeholder="যেমন: 500" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 font-semibold" />
                            </div>
                            <div>
                                <label className="block font-bold text-slate-700 mb-1">প্যাকেজ (ঐচ্ছিক)</label>
                                <select value={leadForm.plan_interest} onChange={(e) => setLeadForm({ ...leadForm, plan_interest: e.target.value })} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 font-semibold">
                                    <option value="">নির্বাচন করুন</option>
                                    <option value="Monthly">মাসিক (৳2,000/মাস)</option>
                                    <option value="Yearly">বার্ষিক (৳20,000/বছর — ২ মাস ছাড়)</option>
                                </select>
                            </div>
                            <div className="sm:col-span-2">
                                <label className="block font-bold text-slate-700 mb-1">বার্তা (ঐচ্ছিক)</label>
                                <textarea rows={2} value={leadForm.message} onChange={(e) => setLeadForm({ ...leadForm, message: e.target.value })} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 font-semibold" />
                            </div>
                            <button type="submit" disabled={submitting} className="sm:col-span-2 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-base flex items-center justify-center gap-2 shadow-md transition">
                                <Send className="w-4 h-4" />
                                <span>{submitting ? 'পাঠানো হচ্ছে...' : 'ডেমো বুকিং কনফার্ম করুন'}</span>
                            </button>
                            <p className="sm:col-span-2 text-center text-sm text-slate-500 font-semibold">
                                {settings.form_assurance_text || 'ডেমো সম্পূর্ণ ফ্রি — কোনো অপ্রয়োজনীয় কল বা স্প্যাম করা হবে না।'}
                            </p>
                        </form>
                    </div>
                </div>
            </section>

            {/* 1.15 Footer */}
            <SiteFooter settings={settings} lang={lang} onBookDemo={() => openBooking()} />

            {/* Book Demo Modal */}
            {bookModalOpen && (
                <div className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-sm flex items-center justify-center p-4">
                    <div className="bg-white text-slate-900 rounded-3xl max-w-lg w-full max-h-[90dvh] flex flex-col overflow-hidden shadow-2xl border border-slate-200">
                        <div className="px-6 py-4 bg-slate-50 border-b border-slate-100 flex items-start justify-between gap-3 shrink-0">
                            <div>
                                <span className="inline-block px-3 py-0.5 rounded-full bg-indigo-600 text-white text-xs font-extrabold mb-1">ফ্রি ডেমো বুকিং</span>
                                <h3 className="font-black text-xl text-slate-900">আপনার প্রতিষ্ঠানের জন্য ডেমো বুক করুন</h3>
                            </div>
                            <button type="button" onClick={() => setBookModalOpen(false)} className="p-2 rounded-xl text-slate-400 hover:bg-slate-200/60"><X className="w-5 h-5" /></button>
                        </div>
                        <form onSubmit={handleLeadSubmit} className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-base overflow-y-auto [scrollbar-width:thin]">
                            <div>
                                <label className="block font-bold text-slate-700 mb-1 text-sm">আপনার নাম *</label>
                                <input type="text" required value={leadForm.name} onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-semibold" />
                            </div>
                            <div>
                                <label className="block font-bold text-slate-700 mb-1 text-sm">মোবাইল নম্বর *</label>
                                <input type="tel" required value={leadForm.phone} onChange={(e) => setLeadForm({ ...leadForm, phone: e.target.value })} placeholder="017XXXXXXXX" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-mono font-bold" />
                            </div>
                            <div>
                                <label className="block font-bold text-slate-700 mb-1 text-sm">প্রতিষ্ঠানের ধরন *</label>
                                <select required value={leadForm.institution_type} onChange={(e) => setLeadForm({ ...leadForm, institution_type: e.target.value })} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-semibold">
                                    <option value="">নির্বাচন করুন</option>
                                    <option value="কিন্ডারগার্টেন">কিন্ডারগার্টেন</option>
                                    <option value="স্কুল">স্কুল</option>
                                    <option value="কলেজ">কলেজ</option>
                                    <option value="মাদ্রাসা">মাদ্রাসা</option>
                                </select>
                            </div>
                            <div>
                                <label className="block font-bold text-slate-700 mb-1 text-sm">প্রতিষ্ঠানের নাম *</label>
                                <input type="text" required value={leadForm.institution_name} onChange={(e) => setLeadForm({ ...leadForm, institution_name: e.target.value })} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-semibold" />
                            </div>
                            <div>
                                <label className="block font-bold text-slate-700 mb-1 text-sm">শিক্ষার্থী সংখ্যা (আনুমানিক — দাম সবার জন্য একই)</label>
                                <input type="text" value={leadForm.student_count} onChange={(e) => setLeadForm({ ...leadForm, student_count: e.target.value })} placeholder="যেমন: 500" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-semibold" />
                            </div>
                            <div>
                                <label className="block font-bold text-slate-700 mb-1 text-sm">প্যাকেজ (ঐচ্ছিক)</label>
                                <select value={leadForm.plan_interest} onChange={(e) => setLeadForm({ ...leadForm, plan_interest: e.target.value })} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-semibold">
                                    <option value="">নির্বাচন করুন</option>
                                    <option value="Monthly">মাসিক (৳2,000/মাস)</option>
                                    <option value="Yearly">বার্ষিক (৳20,000/বছর — ২ মাস ছাড়)</option>
                                </select>
                            </div>
                            <div className="sm:col-span-2">
                                <label className="block font-bold text-slate-700 mb-1 text-sm">বার্তা (ঐচ্ছিক)</label>
                                <textarea rows={2} value={leadForm.message} onChange={(e) => setLeadForm({ ...leadForm, message: e.target.value })} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-semibold" />
                            </div>
                            <button type="submit" disabled={submitting} className="sm:col-span-2 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-base">
                                {submitting ? 'পাঠানো হচ্ছে...' : 'ডেমো বুকিং কনফার্ম করুন'}
                            </button>
                            <p className="sm:col-span-2 text-center text-sm text-slate-500 font-semibold">{settings.form_assurance_text || 'ডেমো সম্পূর্ণ ফ্রি — কোনো অপ্রয়োজনীয় কল বা স্প্যাম করা হবে না।'}</p>
                        </form>
                    </div>
                </div>
            )}

            {/* Mobile Sticky Bottom Action Bar */}
            <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-slate-200 px-3 py-2 grid grid-cols-3 gap-2 shadow-lg">
                <a href={phoneHref} className="py-2 rounded-xl bg-slate-100 text-slate-900 text-xs font-extrabold flex items-center justify-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-indigo-600" /> <span>কল করুন</span>
                </a>
                <a href={whatsappUrl} target="_blank" rel="noreferrer" className="py-2 rounded-xl bg-emerald-500 text-white text-xs font-extrabold flex items-center justify-center gap-1">
                    <MessageCircle className="w-3.5 h-3.5" /> <span>WhatsApp</span>
                </a>
                <button type="button" onClick={() => openBooking()} className="py-2 rounded-xl bg-indigo-600 text-white text-xs font-extrabold flex items-center justify-center gap-1">
                    <CalendarCheck className="w-3.5 h-3.5" /> <span>বুক ডেমো</span>
                </button>
            </div>

            {/* Floating WhatsApp (Desktop only; positioned above ScrollProgressTop) */}
            <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                title="WhatsApp-এ কথা বলুন"
                aria-label="WhatsApp-এ কথা বলুন"
                className="hidden md:flex fixed bottom-20 right-5 z-40 w-12 h-12 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-2xl items-center justify-center transition-transform hover:scale-110"
            >
                <MessageCircle className="w-6 h-6" />
            </a>
        </div>
    );
}
