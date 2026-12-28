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

const safeJson = (raw, fallback = []) => {
    try {
        const parsed = JSON.parse(raw || '[]');
        return Array.isArray(parsed) ? parsed : fallback;
    } catch {
        return fallback;
    }
};

export default function Home({ settings = {} }) {
    const { flash = {}, errors = {} } = usePage().props;
    const [lang, setLang] = useState('bn');
    const [mobileMenu, setMobileMenu] = useState(false);
    const [openFaq, setOpenFaq] = useState(0);
    const [submitting, setSubmitting] = useState(false);
    const [submittedSuccess, setSubmittedSuccess] = useState(false);

    const tr = (bn, en) => (lang === 'en' ? (en || bn) : (bn || en));

    const brandName = settings.brand_name || 'EduSheba';
    const primaryColor = settings.primary_color || '#4f46e5';
    const accentColor = settings.accent_color || '#0d9488';
    const demoUrl = settings.demo_url || '#contact';
    const whatsappClean = String(settings.whatsapp_number || '8801700000000').replace(/[^\d]/g, '');
    const whatsappUrl = `https://wa.me/${whatsappClean}?text=${encodeURIComponent(settings.whatsapp_default_msg || 'Hello EduSheba')}`;
    const phoneHref = `tel:${String(settings.contact_phone || '').replace(/\s+/g, '')}`;

    const stats = safeJson(settings.stats_json, []);
    const features = safeJson(settings.features_json, []);
    const plans = safeJson(settings.plans_json, []);
    const faqs = safeJson(settings.faqs_json, []);
    const testimonials = safeJson(settings.testimonials_json, []);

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

    const selectPlan = (planName) => {
        setLeadForm((prev) => ({ ...prev, plan_interest: planName }));
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900">
            <Head title={`${brandName} — ${tr(settings.brand_tagline_bn, settings.brand_tagline_en)}`} />

            {/* Sticky Navbar */}
            <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
                <div className="container mx-auto px-4 max-w-7xl h-16 flex items-center justify-between gap-3">
                    <a href="#" className="flex items-center gap-2.5 min-w-0">
                        {settings.brand_logo ? (
                            <img src={settings.brand_logo} alt={brandName} className="w-9 h-9 rounded-xl object-contain bg-white border border-slate-200 p-0.5 shrink-0" />
                        ) : (
                            <div className="w-9 h-9 rounded-xl text-white flex items-center justify-center shrink-0 shadow-xs" style={{ backgroundColor: primaryColor }}>
                                <GraduationCap className="w-5 h-5" />
                            </div>
                        )}
                        <div className="min-w-0">
                            <span className="font-black text-lg tracking-tight text-slate-900 block leading-none">{brandName}</span>
                            <span className="text-[10px] font-bold text-slate-500 hidden sm:block truncate max-w-[220px]">
                                {tr(settings.brand_tagline_bn, settings.brand_tagline_en)}
                            </span>
                        </div>
                    </a>

                    <nav className="hidden lg:flex items-center gap-6 text-sm font-bold text-slate-700">
                        {settings.show_features !== '0' && <a href="#features" className="hover:text-indigo-600 transition">{tr('ফিচারসমূহ', 'Features')}</a>}
                        {settings.show_pricing !== '0' && <a href="#pricing" className="hover:text-indigo-600 transition">{tr('প্যাকেজ ও মূল্য', 'Pricing')}</a>}
                        {settings.show_faq !== '0' && <a href="#faq" className="hover:text-indigo-600 transition">{tr('প্রশ্নোত্তর', 'FAQ')}</a>}
                        {settings.show_contact !== '0' && <a href="#contact" className="hover:text-indigo-600 transition">{tr('যোগাযোগ', 'Contact')}</a>}
                    </nav>

                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={() => setLang(lang === 'bn' ? 'en' : 'bn')}
                            className="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-extrabold text-slate-700 transition"
                        >
                            {lang === 'bn' ? 'EN' : 'বাংলা'}
                        </button>
                        {settings.contact_phone && (
                            <a
                                href={phoneHref}
                                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-100 text-xs font-bold text-slate-800 transition"
                            >
                                <Phone className="w-3.5 h-3.5 text-indigo-600" />
                                <span>{settings.contact_phone}</span>
                            </a>
                        )}
                        <a
                            href={demoUrl}
                            target={demoUrl.startsWith('http') ? '_blank' : undefined}
                            rel={demoUrl.startsWith('http') ? 'noreferrer' : undefined}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-white text-xs font-extrabold shadow-sm hover:opacity-95 transition"
                            style={{ backgroundColor: primaryColor }}
                        >
                            <ExternalLink className="w-3.5 h-3.5" />
                            <span>{tr(settings.demo_btn_bn || 'লাইভ ডেমো', settings.demo_btn_en || 'Live Demo')}</span>
                        </a>
                        <button
                            type="button"
                            onClick={() => setMobileMenu(!mobileMenu)}
                            className="lg:hidden p-2 rounded-xl bg-slate-100 text-slate-700"
                        >
                            {mobileMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </button>
                    </div>
                </div>

                {mobileMenu && (
                    <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-2 text-sm font-bold text-slate-700">
                        {settings.show_features !== '0' && <a href="#features" onClick={() => setMobileMenu(false)} className="block py-1.5">{tr('ফিচারসমূহ', 'Features')}</a>}
                        {settings.show_pricing !== '0' && <a href="#pricing" onClick={() => setMobileMenu(false)} className="block py-1.5">{tr('প্যাকেজ ও মূল্য', 'Pricing')}</a>}
                        {settings.show_faq !== '0' && <a href="#faq" onClick={() => setMobileMenu(false)} className="block py-1.5">{tr('প্রশ্নোত্তর', 'FAQ')}</a>}
                        {settings.show_contact !== '0' && <a href="#contact" onClick={() => setMobileMenu(false)} className="block py-1.5">{tr('যোগাযোগ', 'Contact')}</a>}
                    </div>
                )}
            </header>

            {/* Hero Section */}
            <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white py-14 sm:py-20">
                <div className="container mx-auto px-4 max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                    <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
                        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-indigo-200 text-xs font-bold">
                            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                            <span>{tr(settings.hero_badge_bn, settings.hero_badge_en)}</span>
                        </span>
                        <h1 className="text-3xl sm:text-5xl font-black leading-tight tracking-tight">
                            {tr(settings.hero_title_bn, settings.hero_title_en)}
                        </h1>
                        <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                            {tr(settings.hero_subtitle_bn, settings.hero_subtitle_en)}
                        </p>

                        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
                            <a
                                href={demoUrl}
                                target={demoUrl.startsWith('http') ? '_blank' : undefined}
                                rel={demoUrl.startsWith('http') ? 'noreferrer' : undefined}
                                className="px-6 py-3.5 rounded-2xl text-white font-extrabold text-sm shadow-lg flex items-center gap-2 hover:scale-[1.02] transition"
                                style={{ backgroundColor: primaryColor }}
                            >
                                <ExternalLink className="w-4 h-4" />
                                <span>{tr(settings.demo_btn_bn || 'লাইভ ডেমো দেখুন', settings.demo_btn_en || 'View Live Demo')}</span>
                            </a>
                            <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="px-5 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-sm shadow-lg flex items-center gap-2 transition"
                            >
                                <MessageCircle className="w-4 h-4" />
                                <span>{tr('WhatsApp-এ কথা বলুন', 'Chat on WhatsApp')}</span>
                            </a>
                            <a
                                href="#contact"
                                className="px-5 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-sm flex items-center gap-2 transition"
                            >
                                <span>{tr('ডেমো রিকোয়েস্ট করুন', 'Request Callback')}</span>
                                <ArrowRight className="w-4 h-4" />
                            </a>
                        </div>
                    </div>

                    <div className="lg:col-span-5">
                        {settings.hero_image ? (
                            <img
                                src={settings.hero_image}
                                alt={brandName}
                                className="w-full rounded-3xl shadow-2xl border border-white/15 object-cover"
                            />
                        ) : (
                            <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-3xl p-5 sm:p-6 shadow-2xl space-y-4">
                                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                                    <div className="flex items-center gap-2">
                                        <span className="w-3 h-3 rounded-full bg-rose-400" />
                                        <span className="w-3 h-3 rounded-full bg-amber-400" />
                                        <span className="w-3 h-3 rounded-full bg-emerald-400" />
                                    </div>
                                    <span className="text-[11px] font-mono text-indigo-200">{brandName} Cloud Suite</span>
                                </div>
                                <div className="grid grid-cols-2 gap-3 text-xs">
                                    <div className="p-3.5 rounded-2xl bg-white/10 border border-white/10">
                                        <p className="text-indigo-200 font-bold">{tr('অটো রুটিন', 'Auto Routine')}</p>
                                        <p className="text-lg font-black mt-1 text-white">100% Conflict-Free</p>
                                    </div>
                                    <div className="p-3.5 rounded-2xl bg-white/10 border border-white/10">
                                        <p className="text-emerald-200 font-bold">{tr('ক্লাউড হাজিরা', 'Cloud Attendance')}</p>
                                        <p className="text-lg font-black mt-1 text-white">ZKTeco + SMS</p>
                                    </div>
                                    <div className="p-3.5 rounded-2xl bg-white/10 border border-white/10">
                                        <p className="text-amber-200 font-bold">{tr('পেমেন্ট গেটওয়ে', 'Payment Gateways')}</p>
                                        <p className="text-lg font-black mt-1 text-white">bKash, SSL, shurjoPay</p>
                                    </div>
                                    <div className="p-3.5 rounded-2xl bg-white/10 border border-white/10">
                                        <p className="text-sky-200 font-bold">{tr('অটো ব্যাকআপ', 'Auto Backup')}</p>
                                        <p className="text-lg font-black mt-1 text-white">Google Drive Sync</p>
                                    </div>
                                </div>
                                <div className="p-3 rounded-2xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-between text-xs">
                                    <span className="font-bold text-emerald-200">{tr('প্রতিটি প্রতিষ্ঠানের জন্য আলাদা ডাটাবেজ', 'Dedicated Database Per Institution')}</span>
                                    <ShieldCheck className="w-5 h-5 text-emerald-300 shrink-0" />
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </section>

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

            {/* Features Section */}
            {settings.show_features !== '0' && features.length > 0 && (
                <section id="features" className="py-14 sm:py-20 container mx-auto px-4 max-w-7xl">
                    <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
                        <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 font-extrabold text-xs">
                            {tr('সকল প্রয়োজনীয় মডিউল', 'Complete Feature Suite')}
                        </span>
                        <h2 className="text-2xl sm:text-4xl font-black text-slate-900">
                            {tr('কেন আপনার প্রতিষ্ঠানের জন্য EduSheba সেরা?', `Why Choose ${brandName}?`)}
                        </h2>
                        <p className="text-xs sm:text-sm text-slate-500">
                            {tr('ভর্তি থেকে শুরু করে রুটিন, হাজিরা, পরীক্ষা, হিসাব ও ওয়েবসাইট — সবকিছুই একসাথে।', 'From admission to routine, attendance, exams, accounts & website — everything in one place.')}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                        {features.map((f, idx) => {
                            const Icon = ICON_MAP[f.icon] || Sparkles;
                            return (
                                <div key={idx} className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 space-y-3">
                                    <div className="w-11 h-11 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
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

            {/* Pricing Section */}
            {settings.show_pricing !== '0' && plans.length > 0 && (
                <section id="pricing" className="py-14 sm:py-20 bg-white border-y border-slate-200/80">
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
                                        className={`rounded-3xl p-6 sm:p-7 border flex flex-col justify-between transition ${
                                            p.highlighted
                                                ? 'bg-slate-900 text-white border-indigo-500 shadow-xl scale-[1.01]'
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
                                            onClick={() => selectPlan(tr(p.name_bn, p.name_en))}
                                            className={`mt-6 w-full py-3 rounded-2xl font-extrabold text-xs transition ${
                                                p.highlighted
                                                    ? 'bg-indigo-600 hover:bg-indigo-500 text-white'
                                                    : 'bg-slate-900 hover:bg-slate-800 text-white'
                                            }`}
                                        >
                                            {tr('এই প্যাকেজটি নিতে যোগাযোগ করুন', 'Select This Plan')}
                                        </button>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>
            )}

            {/* Testimonials */}
            {settings.show_testimonials !== '0' && testimonials.length > 0 && (
                <section className="py-14 container mx-auto px-4 max-w-6xl">
                    <h2 className="text-2xl sm:text-3xl font-black text-center text-slate-900 mb-8">
                        {tr('শিক্ষা প্রতিষ্ঠান প্রধানদের মতামত', 'What Institution Leaders Say')}
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {testimonials.map((tm, idx) => (
                            <div key={idx} className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-3">
                                <div className="flex items-center gap-1 text-amber-400">
                                    {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                                </div>
                                <p className="text-sm text-slate-700 leading-relaxed">“{tr(tm.quote_bn, tm.quote_en)}”</p>
                                <div>
                                    <p className="font-extrabold text-slate-900 text-sm">{tr(tm.name_bn, tm.name_en)}</p>
                                    <p className="text-xs text-slate-500">{tr(tm.role_bn, tm.role_en)}</p>
                                </div>
                            </div>
                        ))}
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

            {/* Contact & Lead Form Section */}
            {settings.show_contact !== '0' && (
                <section id="contact" className="py-14 sm:py-20 bg-slate-900 text-white">
                    <div className="container mx-auto px-4 max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        <div className="lg:col-span-5 space-y-5">
                            <span className="px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-200 text-xs font-bold">
                                {tr('সরাসরি যোগাযোগ ও ডেমো', 'Direct Contact & Demo')}
                            </span>
                            <h2 className="text-2xl sm:text-3xl font-black leading-snug">
                                {tr('আপনার প্রতিষ্ঠানের জন্য আজই ফ্রি ডেমো বা পরামর্শ নিন', 'Get a Free Live Demo for Your Institution Today')}
                            </h2>
                            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                                {tr('নিচের ফর্মটি পূরণ করুন অথবা সরাসরি WhatsApp ও ফোনে আমাদের সাথে কথা বলুন।', 'Fill out the form or reach out directly via WhatsApp or phone call.')}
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
                            <h3 className="text-lg font-extrabold mb-4">{tr('ডেমো / কোটেশন রিকোয়েস্ট ফর্ম', 'Request Demo / Consultation')}</h3>

                            {(flash?.success || submittedSuccess) && (
                                <div className="mb-4 p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold space-y-2">
                                    <p>{flash?.success || tr('আপনার তথ্য সফলভাবে পাঠানো হয়েছে!', 'Your inquiry has been submitted!')}</p>
                                    <a href={whatsappUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-emerald-700 underline">
                                        <MessageCircle className="w-3.5 h-3.5" />
                                        <span>{tr('দ্রুত রেসপন্সের জন্য WhatsApp-এ মেসেজ দিন', 'Message on WhatsApp for faster response')}</span>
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
                                    <label className="block font-bold text-slate-700 mb-1">{tr('প্রতিষ্ঠানের নাম', 'Institution Name')}</label>
                                    <input type="text" value={leadForm.institution_name} onChange={(e) => setLeadForm({ ...leadForm, institution_name: e.target.value })} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 font-semibold" />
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
                                    <label className="block font-bold text-slate-700 mb-1">{tr('আগ্রহী প্যাকেজ', 'Interested Plan')}</label>
                                    <input type="text" value={leadForm.plan_interest} onChange={(e) => setLeadForm({ ...leadForm, plan_interest: e.target.value })} placeholder="Standard / Annual / Custom" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 font-semibold" />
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
                                    <span>{submitting ? tr('পাঠানো হচ্ছে...', 'Sending...') : tr('আবেদন জমা দিন', 'Submit Request')}</span>
                                </button>
                            </form>
                        </div>
                    </div>
                </section>
            )}

            {/* Footer */}
            <footer className="bg-slate-950 text-slate-400 py-6 border-t border-slate-800 text-xs">
                <div className="container mx-auto px-4 max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-3">
                    <p>© {new Date().getFullYear()} {brandName}. {tr(settings.footer_text_bn, settings.footer_text_en)}</p>
                    <div className="flex items-center gap-4">
                        <a href={demoUrl} target={demoUrl.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="hover:text-white">
                            {tr('লাইভ ডেমো', 'Live Demo')}
                        </a>
                        <a href="/login" className="hover:text-white">Admin</a>
                    </div>
                </div>
            </footer>

            {/* Floating WhatsApp Button */}
            <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                title="Chat on WhatsApp"
                className="fixed bottom-5 right-5 z-50 w-13 h-13 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-2xl flex items-center justify-center transition-transform hover:scale-110"
            >
                <MessageCircle className="w-6 h-6" />
            </a>
        </div>
    );
}
