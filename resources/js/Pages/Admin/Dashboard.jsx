import React, { useState } from 'react';
import { Head, router, usePage } from '@inertiajs/react';
import {
    LayoutDashboard,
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
    Upload,
} from 'lucide-react';

const safeJson = (raw, fallback = []) => {
    try {
        const parsed = JSON.parse(raw || '[]');
        return Array.isArray(parsed) ? parsed : fallback;
    } catch {
        return fallback;
    }
};

export default function Dashboard({ settings = {}, leads = [], stats = {} }) {
    const { auth, flash = {} } = usePage().props;
    const [tab, setTab] = useState('leads');
    const [saving, setSaving] = useState(false);
    const [uploadingIdx, setUploadingIdx] = useState(null);

    const [form, setForm] = useState({
        brand_name: settings.brand_name || 'EduSheba',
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
        show_features: settings.show_features ?? '1',
        show_pricing: settings.show_pricing ?? '1',
        show_testimonials: settings.show_testimonials ?? '1',
        show_faq: settings.show_faq ?? '1',
        show_contact: settings.show_contact ?? '1',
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
    const [statsList, setStatsList] = useState(() => safeJson(settings.stats_json, []));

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
            if (data.ok && data.url) {
                onUploaded(data.url);
            }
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

    const tabs = [
        { id: 'leads', label: `লিড ও বুকিং (${stats.new_leads || 0} নতুন)`, icon: MessageSquare },
        { id: 'brand', label: 'ব্র্যান্ড, ডেমো ও যোগাযোগ', icon: Settings },
        { id: 'hero', label: 'হিরো ও ভিডিও সেকশন', icon: Video },
        { id: 'features', label: 'ফিচার ও প্যাকেজ', icon: CreditCard },
        { id: 'reviews', label: 'কাস্টমার রিভিউ ও FAQ', icon: Sparkles },
        { id: 'account', label: 'অ্যাডমিন অ্যাকাউন্ট', icon: User },
    ];

    return (
        <div className="min-h-screen bg-slate-100 text-slate-900">
            <Head title={`${form.brand_name} — Admin CMS`} />

            <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
                <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center">
                            <GraduationCap className="w-5 h-5" />
                        </div>
                        <div>
                            <h1 className="font-black text-base text-slate-900">{form.brand_name} CMS Panel</h1>
                            <p className="text-[11px] text-slate-500">ল্যান্ডিং পেজ ও ডেমো বুকিং ম্যানেজমেন্ট</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <a href="/" target="_blank" rel="noreferrer" className="px-3 py-2 rounded-xl bg-indigo-50 text-indigo-700 font-bold text-xs flex items-center gap-1.5">
                            <ExternalLink className="w-3.5 h-3.5" />
                            <span>সাইট দেখুন</span>
                        </a>
                        <button
                            type="button"
                            onClick={() => router.post('/zhadmin/logout')}
                            className="px-3 py-2 rounded-xl bg-rose-50 text-rose-700 font-bold text-xs flex items-center gap-1.5"
                        >
                            <LogOut className="w-3.5 h-3.5" />
                            <span>লগআউট</span>
                        </button>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 py-6 space-y-5 text-xs">
                {flash?.success && (
                    <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold">
                        {flash.success}
                    </div>
                )}

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="bg-white rounded-2xl p-4 border border-slate-200">
                        <p className="text-slate-500 font-bold">মোট বুকিং / লিড</p>
                        <p className="text-2xl font-black text-slate-900 mt-1">{stats.total_leads || 0}</p>
                    </div>
                    <div className="bg-white rounded-2xl p-4 border border-slate-200">
                        <p className="text-indigo-600 font-bold">নতুন লিড</p>
                        <p className="text-2xl font-black text-indigo-700 mt-1">{stats.new_leads || 0}</p>
                    </div>
                    <div className="bg-white rounded-2xl p-4 border border-slate-200">
                        <p className="text-amber-600 font-bold">যোগাযোগ হয়েছে</p>
                        <p className="text-2xl font-black text-amber-700 mt-1">{stats.contacted_leads || 0}</p>
                    </div>
                    <div className="bg-white rounded-2xl p-4 border border-slate-200">
                        <p className="text-emerald-600 font-bold">কনভার্টেড (সেল)</p>
                        <p className="text-2xl font-black text-emerald-700 mt-1">{stats.converted_leads || 0}</p>
                    </div>
                </div>

                <div className="flex flex-wrap gap-2">
                    {tabs.map((t) => {
                        const Icon = t.icon;
                        return (
                            <button
                                key={t.id}
                                type="button"
                                onClick={() => setTab(t.id)}
                                className={`px-3.5 py-2.5 rounded-2xl font-bold flex items-center gap-1.5 transition ${
                                    tab === t.id ? 'bg-indigo-600 text-white shadow-sm' : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                                }`}
                            >
                                <Icon className="w-4 h-4" />
                                <span>{t.label}</span>
                            </button>
                        );
                    })}
                </div>

                {/* TAB: LEADS */}
                {tab === 'leads' && (
                    <div className="bg-white rounded-3xl p-5 border border-slate-200 space-y-3">
                        <h2 className="font-extrabold text-sm text-slate-900">কাস্টমার ডেমো বুকিং ও লিড তালিকা</h2>
                        {leads.length === 0 ? (
                            <p className="text-slate-400 py-8 text-center">এখনো কোনো ডেমো বুকিং আসেনি।</p>
                        ) : (
                            <div className="space-y-3">
                                {leads.map((l) => (
                                    <div key={l.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                                        <div className="space-y-1">
                                            <div className="flex flex-wrap items-center gap-2">
                                                <span className="font-extrabold text-sm text-slate-900">{l.name}</span>
                                                {l.institution_name && <span className="px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 font-bold">{l.institution_name}</span>}
                                                {l.plan_interest && <span className="px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 font-bold">{l.plan_interest}</span>}
                                            </div>
                                            <p className="font-mono font-bold text-slate-700">
                                                {l.phone} {l.email ? `• ${l.email}` : ''} {l.student_count ? `• শিক্ষার্থী: ${l.student_count}` : ''}
                                            </p>
                                            {l.message && <p className="text-slate-600">{l.message}</p>}
                                        </div>

                                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                                            <a
                                                href={`https://wa.me/${String(l.phone).replace(/[^\d]/g, '').replace(/^0/, '880')}`}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="px-3 py-1.5 rounded-xl bg-emerald-600 text-white font-bold inline-flex items-center gap-1"
                                            >
                                                <MessageCircle className="w-3.5 h-3.5" />
                                                <span>WhatsApp</span>
                                            </a>
                                            <a href={`tel:${l.phone}`} className="px-3 py-1.5 rounded-xl bg-slate-200 text-slate-800 font-bold inline-flex items-center gap-1">
                                                <Phone className="w-3.5 h-3.5" />
                                                <span>কল</span>
                                            </a>
                                            <select
                                                value={l.status}
                                                onChange={(e) => router.put(`/zhadmin/leads/${l.id}`, { status: e.target.value, notes: l.notes || '' }, { preserveScroll: true })}
                                                className="bg-white border border-slate-200 rounded-xl px-2.5 py-1.5 font-bold"
                                            >
                                                <option value="new">New</option>
                                                <option value="contacted">Contacted</option>
                                                <option value="converted">Converted</option>
                                                <option value="archived">Archived</option>
                                            </select>
                                            <button
                                                type="button"
                                                onClick={() => router.delete(`/zhadmin/leads/${l.id}`, { preserveScroll: true })}
                                                className="p-2 rounded-xl text-rose-600 hover:bg-rose-50"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {/* TAB: BRAND, DEMO & CONTACT */}
                {tab === 'brand' && (
                    <form onSubmit={saveAllSettings} className="bg-white rounded-3xl p-6 border border-slate-200 space-y-4">
                        <h2 className="font-extrabold text-sm text-slate-900">ব্র্যান্ড, কাস্টম ডেমো লিংক ও যোগাযোগ</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                            <div>
                                <label className="block font-bold text-slate-700 mb-1">ব্র্যান্ড নাম</label>
                                <input type="text" value={form.brand_name} onChange={(e) => setForm({ ...form, brand_name: e.target.value })} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-bold" />
                            </div>
                            <div>
                                <label className="block font-bold text-slate-700 mb-1">ট্যাগলাইন (বাংলা)</label>
                                <input type="text" value={form.brand_tagline_bn} onChange={(e) => setForm({ ...form, brand_tagline_bn: e.target.value })} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-semibold" />
                            </div>
                            <div>
                                <label className="block font-bold text-slate-700 mb-1">Tagline (English)</label>
                                <input type="text" value={form.brand_tagline_en} onChange={(e) => setForm({ ...form, brand_tagline_en: e.target.value })} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-semibold" />
                            </div>
                            <div>
                                <label className="block font-bold text-slate-700 mb-1">কাস্টম ডেমো লিংক (সাবডোমেইন URL) *</label>
                                <input type="text" value={form.demo_url} onChange={(e) => setForm({ ...form, demo_url: e.target.value })} placeholder="https://demo.edusheba.com" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-mono font-bold" />
                            </div>
                            <div>
                                <label className="block font-bold text-slate-700 mb-1">WhatsApp নম্বর (880 সহ)</label>
                                <input type="text" value={form.whatsapp_number} onChange={(e) => setForm({ ...form, whatsapp_number: e.target.value })} placeholder="88017XXXXXXXX" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-mono font-bold" />
                            </div>
                            <div>
                                <label className="block font-bold text-slate-700 mb-1">ডাইরেক্ট কল নম্বর</label>
                                <input type="text" value={form.contact_phone} onChange={(e) => setForm({ ...form, contact_phone: e.target.value })} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-mono font-bold" />
                            </div>
                            <div>
                                <label className="block font-bold text-slate-700 mb-1">ইমেইল</label>
                                <input type="email" value={form.contact_email} onChange={(e) => setForm({ ...form, contact_email: e.target.value })} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-semibold" />
                            </div>
                            <div>
                                <label className="block font-bold text-slate-700 mb-1">প্রাইমারি থিম কালার</label>
                                <input type="color" value={form.primary_color} onChange={(e) => setForm({ ...form, primary_color: e.target.value })} className="w-full h-10 bg-slate-50 border border-slate-200 rounded-xl p-1" />
                            </div>
                            <div>
                                <label className="block font-bold text-slate-700 mb-1">অ্যাক্সেন্ট কালার</label>
                                <input type="color" value={form.accent_color} onChange={(e) => setForm({ ...form, accent_color: e.target.value })} className="w-full h-10 bg-slate-50 border border-slate-200 rounded-xl p-1" />
                            </div>
                            <div>
                                <label className="block font-bold text-slate-700 mb-1">লোগো আপলোড</label>
                                <input type="file" accept="image/*" onChange={(e) => setLogoFile(e.target.files?.[0] || null)} className="w-full border border-slate-200 rounded-xl p-1.5" />
                            </div>
                            <div>
                                <label className="block font-bold text-slate-700 mb-1">ফেভিকন আপলোড</label>
                                <input type="file" accept="image/*" onChange={(e) => setFaviconFile(e.target.files?.[0] || null)} className="w-full border border-slate-200 rounded-xl p-1.5" />
                            </div>
                            <div>
                                <label className="block font-bold text-slate-700 mb-1">SEO Title</label>
                                <input type="text" value={form.seo_title} onChange={(e) => setForm({ ...form, seo_title: e.target.value })} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-semibold" />
                            </div>
                        </div>
                        <button type="submit" disabled={saving} className="px-6 py-3 rounded-2xl bg-indigo-600 text-white font-extrabold inline-flex items-center gap-2">
                            <Save className="w-4 h-4" />
                            <span>{saving ? 'সেভ হচ্ছে...' : 'সেটিংস সেভ করুন'}</span>
                        </button>
                    </form>
                )}

                {/* TAB: HERO & VIDEO SHOWCASE */}
                {tab === 'hero' && (
                    <form onSubmit={saveAllSettings} className="space-y-5">
                        <div className="bg-white rounded-3xl p-6 border border-slate-200 space-y-4">
                            <h2 className="font-extrabold text-sm text-slate-900">হিরো সেকশন ও মূল প্রজেক্ট ভিডিও (২–৩ মিনিটের সারাংশ)</h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div>
                                    <label className="block font-bold text-slate-700 mb-1">হিরো টাইটেল (বাংলা)</label>
                                    <input type="text" value={form.hero_title_bn} onChange={(e) => setForm({ ...form, hero_title_bn: e.target.value })} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-bold" />
                                </div>
                                <div>
                                    <label className="block font-bold text-slate-700 mb-1">Hero Title (English)</label>
                                    <input type="text" value={form.hero_title_en} onChange={(e) => setForm({ ...form, hero_title_en: e.target.value })} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-bold" />
                                </div>
                                <div>
                                    <label className="block font-bold text-slate-700 mb-1">হিরো সাবটাইটেল (বাংলা)</label>
                                    <textarea rows={3} value={form.hero_subtitle_bn} onChange={(e) => setForm({ ...form, hero_subtitle_bn: e.target.value })} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2" />
                                </div>
                                <div>
                                    <label className="block font-bold text-slate-700 mb-1">Hero Subtitle (English)</label>
                                    <textarea rows={3} value={form.hero_subtitle_en} onChange={(e) => setForm({ ...form, hero_subtitle_en: e.target.value })} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2" />
                                </div>
                            </div>

                            <div className="pt-4 border-t border-slate-100 space-y-3">
                                <h3 className="font-extrabold text-sm text-indigo-700">মূল সারাংশ ভিডিও (YouTube লিংক অথবা সরাসরি MP4 ভিডিও আপলোড)</h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    <div>
                                        <label className="block font-bold text-slate-700 mb-1">YouTube ভিডিও লিংক (URL)</label>
                                        <input type="text" value={form.youtube_video_url} onChange={(e) => setForm({ ...form, youtube_video_url: e.target.value })} placeholder="https://www.youtube.com/watch?v=..." className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-mono font-semibold" />
                                    </div>
                                    <div>
                                        <label className="block font-bold text-slate-700 mb-1">অথবা সরাসরি ভিডিও আপলোড (.mp4 / .webm)</label>
                                        <input type="file" accept="video/mp4,video/webm,video/quicktime" onChange={(e) => setMainVideoFile(e.target.files?.[0] || null)} className="w-full border border-slate-200 rounded-xl p-1.5" />
                                        {form.main_video_file && <p className="text-[11px] text-emerald-700 font-bold mt-1">বর্তমান আপলোডকৃত ভিডিও: {form.main_video_file}</p>}
                                    </div>
                                    <div>
                                        <label className="block font-bold text-slate-700 mb-1">ভিডিও শিরোনাম (বাংলা)</label>
                                        <input type="text" value={form.video_title_bn} onChange={(e) => setForm({ ...form, video_title_bn: e.target.value })} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-bold" />
                                    </div>
                                    <div>
                                        <label className="block font-bold text-slate-700 mb-1">Video Title (English)</label>
                                        <input type="text" value={form.video_title_en} onChange={(e) => setForm({ ...form, video_title_en: e.target.value })} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-bold" />
                                    </div>
                                </div>
                                <label className="inline-flex items-center gap-2 font-bold cursor-pointer">
                                    <input type="checkbox" checked={form.video_autoplay !== '0'} onChange={(e) => setForm({ ...form, video_autoplay: e.target.checked ? '1' : '0' })} className="rounded" />
                                    <span>পেজে ঢোকার সাথে সাথে ভিডিও অটো-প্লে হবে (Muted Autoplay)</span>
                                </label>
                            </div>

                            <div className="flex flex-wrap gap-4 pt-2 border-t border-slate-100 font-bold">
                                {[
                                    { k: 'show_video', l: 'ভিডিও সেকশন দেখান' },
                                    { k: 'show_features', l: 'ফিচার সেকশন দেখান' },
                                    { k: 'show_pricing', l: 'প্যাকেজ সেকশন দেখান' },
                                    { k: 'show_testimonials', l: 'কাস্টমার রিভিউ দেখান' },
                                    { k: 'show_faq', l: 'FAQ সেকশন দেখান' },
                                    { k: 'show_contact', l: 'বুকিং ফর্ম দেখান' },
                                ].map((sw) => (
                                    <label key={sw.k} className="inline-flex items-center gap-2 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={form[sw.k] !== '0'}
                                            onChange={(e) => setForm({ ...form, [sw.k]: e.target.checked ? '1' : '0' })}
                                            className="rounded"
                                        />
                                        <span>{sw.l}</span>
                                    </label>
                                ))}
                            </div>

                            <button type="submit" disabled={saving} className="px-6 py-3 rounded-2xl bg-indigo-600 text-white font-extrabold inline-flex items-center gap-2">
                                <Save className="w-4 h-4" />
                                <span>{saving ? 'সেভ হচ্ছে...' : 'পরিবর্তন সেভ করুন'}</span>
                            </button>
                        </div>

                        {/* Extra Showcase Videos */}
                        <div className="bg-white rounded-3xl p-6 border border-slate-200 space-y-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h3 className="font-extrabold text-sm text-slate-900">অতিরিক্ত মডিউল ভিডিও গ্যালারি ({extraVideos.length})</h3>
                                    <p className="text-[11px] text-slate-500">যেমন: অটো রুটিন ডেমো, হাজিরা ডিভাইস ডেমো, অনলাইন ভর্তি ভিডিও</p>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setExtraVideos([...extraVideos, { title_bn: 'নতুন ডেমো ভিডিও', title_en: 'Demo Video', youtube_url: '', video_url: '' }])}
                                    className="px-3 py-1.5 rounded-xl bg-indigo-600 text-white font-bold inline-flex items-center gap-1"
                                >
                                    <Plus className="w-3.5 h-3.5" />
                                    <span>ভিডিও যোগ</span>
                                </button>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                {extraVideos.map((v, idx) => (
                                    <div key={idx} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                                        <div className="flex justify-between items-center">
                                            <span className="font-bold text-indigo-700">ভিডিও #{idx + 1}</span>
                                            <button type="button" onClick={() => setExtraVideos(extraVideos.filter((_, i) => i !== idx))} className="text-rose-600"><Trash2 className="w-4 h-4" /></button>
                                        </div>
                                        <input type="text" value={v.title_bn} onChange={(e) => { const n = [...extraVideos]; n[idx].title_bn = e.target.value; setExtraVideos(n); }} placeholder="শিরোনাম (বাংলা)" className="w-full bg-white border border-slate-200 rounded-xl px-3 py-1.5 font-bold" />
                                        <input type="text" value={v.youtube_url} onChange={(e) => { const n = [...extraVideos]; n[idx].youtube_url = e.target.value; setExtraVideos(n); }} placeholder="YouTube URL (অথবা নিচে ফাইল আপলোড করুন)" className="w-full bg-white border border-slate-200 rounded-xl px-3 py-1.5 font-mono" />
                                        <div className="flex items-center gap-2">
                                            <input type="file" accept="video/mp4,video/webm" onChange={(e) => uploadMediaFile(e.target.files?.[0], `ev_${idx}`, (url) => { const n = [...extraVideos]; n[idx].video_url = url; setExtraVideos(n); })} className="flex-1 bg-white border border-slate-200 rounded-xl p-1" />
                                            {uploadingIdx === `ev_${idx}` && <span className="text-indigo-600 font-bold">আপলোড হচ্ছে...</span>}
                                        </div>
                                        {v.video_url && <p className="text-[11px] text-emerald-700 font-bold truncate">Uploaded: {v.video_url}</p>}
                                    </div>
                                ))}
                            </div>
                            <button type="button" onClick={saveAllSettings} disabled={saving} className="px-6 py-3 rounded-2xl bg-indigo-600 text-white font-extrabold inline-flex items-center gap-2">
                                <Save className="w-4 h-4" />
                                <span>{saving ? 'সেভ হচ্ছে...' : 'ভিডিও গ্যালারি সেভ করুন'}</span>
                            </button>
                        </div>
                    </form>
                )}

                {/* TAB: FEATURES & PRICING */}
                {tab === 'features' && (
                    <div className="space-y-5">
                        <div className="bg-white rounded-3xl p-6 border border-slate-200 space-y-4">
                            <div className="flex items-center justify-between">
                                <h2 className="font-extrabold text-sm">ফিচার কার্ডসমূহ ({featuresList.length})</h2>
                                <button
                                    type="button"
                                    onClick={() => setFeaturesList([...featuresList, { icon: 'Sparkles', title_bn: 'নতুন ফিচার', title_en: 'New Feature', desc_bn: '', desc_en: '' }])}
                                    className="px-3 py-1.5 rounded-xl bg-indigo-600 text-white font-bold inline-flex items-center gap-1"
                                >
                                    <Plus className="w-3.5 h-3.5" />
                                    <span>ফিচার যোগ</span>
                                </button>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                {featuresList.map((f, idx) => (
                                    <div key={idx} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                                        <div className="flex justify-between items-center gap-2">
                                            <span className="font-bold text-indigo-700">#{idx + 1}</span>
                                            <button type="button" onClick={() => setFeaturesList(featuresList.filter((_, i) => i !== idx))} className="text-rose-600"><Trash2 className="w-4 h-4" /></button>
                                        </div>
                                        <input type="text" value={f.title_bn} onChange={(e) => { const n = [...featuresList]; n[idx].title_bn = e.target.value; setFeaturesList(n); }} placeholder="শিরোনাম (বাংলা)" className="w-full bg-white border border-slate-200 rounded-xl px-3 py-1.5 font-bold" />
                                        <input type="text" value={f.title_en} onChange={(e) => { const n = [...featuresList]; n[idx].title_en = e.target.value; setFeaturesList(n); }} placeholder="Title (English)" className="w-full bg-white border border-slate-200 rounded-xl px-3 py-1.5 font-bold" />
                                        <textarea rows={2} value={f.desc_bn} onChange={(e) => { const n = [...featuresList]; n[idx].desc_bn = e.target.value; setFeaturesList(n); }} placeholder="বিবরণ (বাংলা)" className="w-full bg-white border border-slate-200 rounded-xl px-3 py-1.5" />
                                    </div>
                                ))}
                            </div>
                            <button type="button" onClick={saveAllSettings} disabled={saving} className="px-6 py-3 rounded-2xl bg-indigo-600 text-white font-extrabold inline-flex items-center gap-2">
                                <Save className="w-4 h-4" />
                                <span>{saving ? 'সেভ হচ্ছে...' : 'ফিচার ও প্যাকেজ সেভ করুন'}</span>
                            </button>
                        </div>

                        <div className="bg-white rounded-3xl p-6 border border-slate-200 space-y-4">
                            <div className="flex items-center justify-between">
                                <h2 className="font-extrabold text-sm">প্রাইসিং প্যাকেজ ({plansList.length})</h2>
                                <button
                                    type="button"
                                    onClick={() => setPlansList([...plansList, { name_bn: 'নতুন প্যাকেজ', name_en: 'New Plan', price_bn: '৳ ২,০০০', price_en: '৳ 2,000', period_bn: '/ মাস', period_en: '/ month', badge_bn: '', badge_en: '', highlighted: false, features_bn: ['সুবিধা ১'], features_en: ['Feature 1'] }])}
                                    className="px-3 py-1.5 rounded-xl bg-emerald-600 text-white font-bold inline-flex items-center gap-1"
                                >
                                    <Plus className="w-3.5 h-3.5" />
                                    <span>প্যাকেজ যোগ</span>
                                </button>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                {plansList.map((p, idx) => (
                                    <div key={idx} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                                        <div className="flex justify-between items-center">
                                            <label className="inline-flex items-center gap-1.5 font-bold">
                                                <input type="checkbox" checked={Boolean(p.highlighted)} onChange={(e) => { const n = [...plansList]; n[idx].highlighted = e.target.checked; setPlansList(n); }} className="rounded" />
                                                <span>হাইলাইটেড</span>
                                            </label>
                                            <button type="button" onClick={() => setPlansList(plansList.filter((_, i) => i !== idx))} className="text-rose-600"><Trash2 className="w-4 h-4" /></button>
                                        </div>
                                        <input type="text" value={p.name_bn} onChange={(e) => { const n = [...plansList]; n[idx].name_bn = e.target.value; setPlansList(n); }} placeholder="প্যাকেজের নাম" className="w-full bg-white border border-slate-200 rounded-xl px-3 py-1.5 font-bold" />
                                        <input type="text" value={p.price_bn} onChange={(e) => { const n = [...plansList]; n[idx].price_bn = e.target.value; setPlansList(n); }} placeholder="মূল্য (৳)" className="w-full bg-white border border-slate-200 rounded-xl px-3 py-1.5 font-bold" />
                                        <textarea rows={3} value={(p.features_bn || []).join('\n')} onChange={(e) => { const n = [...plansList]; n[idx].features_bn = e.target.value.split('\n'); setPlansList(n); }} placeholder="প্রতি লাইনে একটি করে সুবিধা" className="w-full bg-white border border-slate-200 rounded-xl px-3 py-1.5" />
                                    </div>
                                ))}
                            </div>
                            <button type="button" onClick={saveAllSettings} disabled={saving} className="px-6 py-3 rounded-2xl bg-indigo-600 text-white font-extrabold inline-flex items-center gap-2">
                                <Save className="w-4 h-4" />
                                <span>{saving ? 'সেভ হচ্ছে...' : 'প্যাকেজ সেভ করুন'}</span>
                            </button>
                        </div>
                    </div>
                )}

                {/* TAB: CUSTOMER REVIEWS (TEXT + IMAGE + VIDEO) & FAQ */}
                {tab === 'reviews' && (
                    <div className="space-y-5">
                        <div className="bg-white rounded-3xl p-6 border border-slate-200 space-y-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h2 className="font-extrabold text-sm">কাস্টমার রিভিউ সিস্টেম — টেক্সট, ছবি ও ভিডিও ({testimonialsList.length})</h2>
                                    <p className="text-[11px] text-slate-500">প্রতিটি রিভিউতে টেক্সটের পাশাপাশি কাস্টমারের ছবি/স্ক্রিনশট অথবা ভিডিও রিভিউ (YouTube / MP4) যোগ করা যাবে</p>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setTestimonialsList([...testimonialsList, { name_bn: '', name_en: '', role_bn: '', role_en: '', quote_bn: '', quote_en: '', image_url: '', youtube_url: '', video_url: '' }])}
                                    className="px-3 py-1.5 rounded-xl bg-indigo-600 text-white font-bold inline-flex items-center gap-1"
                                >
                                    <Plus className="w-3.5 h-3.5" />
                                    <span>রিভিউ যোগ</span>
                                </button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {testimonialsList.map((tm, idx) => (
                                    <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5">
                                        <div className="flex justify-between items-center">
                                            <span className="font-bold text-indigo-700">রিভিউ #{idx + 1}</span>
                                            <button type="button" onClick={() => setTestimonialsList(testimonialsList.filter((_, i) => i !== idx))} className="text-rose-600"><Trash2 className="w-4 h-4" /></button>
                                        </div>
                                        <div className="grid grid-cols-2 gap-2">
                                            <input type="text" value={tm.name_bn} onChange={(e) => { const n = [...testimonialsList]; n[idx].name_bn = e.target.value; setTestimonialsList(n); }} placeholder="কাস্টমারের নাম" className="bg-white border border-slate-200 rounded-xl px-3 py-1.5 font-bold" />
                                            <input type="text" value={tm.role_bn} onChange={(e) => { const n = [...testimonialsList]; n[idx].role_bn = e.target.value; setTestimonialsList(n); }} placeholder="পদবি ও প্রতিষ্ঠান" className="bg-white border border-slate-200 rounded-xl px-3 py-1.5 font-semibold" />
                                        </div>
                                        <textarea rows={2} value={tm.quote_bn} onChange={(e) => { const n = [...testimonialsList]; n[idx].quote_bn = e.target.value; setTestimonialsList(n); }} placeholder="কাস্টমারের রিভিউ / মতামত (টেক্সট)..." className="w-full bg-white border border-slate-200 rounded-xl px-3 py-1.5" />

                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                                            <div>
                                                <label className="block text-[11px] font-bold text-slate-600 mb-1">ছবি / স্ক্রিনশট আপলোড</label>
                                                <input type="file" accept="image/*" onChange={(e) => uploadMediaFile(e.target.files?.[0], `tm_img_${idx}`, (url) => { const n = [...testimonialsList]; n[idx].image_url = url; setTestimonialsList(n); })} className="w-full bg-white border border-slate-200 rounded-xl p-1" />
                                                {tm.image_url && <p className="text-[10px] text-emerald-700 font-bold truncate mt-0.5">{tm.image_url}</p>}
                                            </div>
                                            <div>
                                                <label className="block text-[11px] font-bold text-slate-600 mb-1">ভিডিও রিভিউ আপলোড (MP4)</label>
                                                <input type="file" accept="video/mp4,video/webm" onChange={(e) => uploadMediaFile(e.target.files?.[0], `tm_vid_${idx}`, (url) => { const n = [...testimonialsList]; n[idx].video_url = url; setTestimonialsList(n); })} className="w-full bg-white border border-slate-200 rounded-xl p-1" />
                                                {tm.video_url && <p className="text-[10px] text-emerald-700 font-bold truncate mt-0.5">{tm.video_url}</p>}
                                            </div>
                                        </div>
                                        <input type="text" value={tm.youtube_url || ''} onChange={(e) => { const n = [...testimonialsList]; n[idx].youtube_url = e.target.value; setTestimonialsList(n); }} placeholder="অথবা YouTube ভিডিও রিভিউ লিংক (ঐচ্ছিক)" className="w-full bg-white border border-slate-200 rounded-xl px-3 py-1.5 font-mono" />
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="bg-white rounded-3xl p-6 border border-slate-200 space-y-4">
                            <div className="flex items-center justify-between">
                                <h2 className="font-extrabold text-sm">প্রশ্নোত্তর (FAQ — {faqsList.length})</h2>
                                <button
                                    type="button"
                                    onClick={() => setFaqsList([...faqsList, { q_bn: 'নতুন প্রশ্ন?', q_en: 'New question?', a_bn: 'উত্তর লিখুন...', a_en: 'Answer...' }])}
                                    className="px-3 py-1.5 rounded-xl bg-indigo-600 text-white font-bold inline-flex items-center gap-1"
                                >
                                    <Plus className="w-3.5 h-3.5" />
                                    <span>প্রশ্ন যোগ</span>
                                </button>
                            </div>
                            <div className="space-y-3">
                                {faqsList.map((fq, idx) => (
                                    <div key={idx} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                                        <div className="flex justify-between">
                                            <span className="font-bold">FAQ #{idx + 1}</span>
                                            <button type="button" onClick={() => setFaqsList(faqsList.filter((_, i) => i !== idx))} className="text-rose-600"><Trash2 className="w-4 h-4" /></button>
                                        </div>
                                        <input type="text" value={fq.q_bn} onChange={(e) => { const n = [...faqsList]; n[idx].q_bn = e.target.value; setFaqsList(n); }} placeholder="প্রশ্ন (বাংলা)" className="w-full bg-white border border-slate-200 rounded-xl px-3 py-1.5 font-bold" />
                                        <textarea rows={2} value={fq.a_bn} onChange={(e) => { const n = [...faqsList]; n[idx].a_bn = e.target.value; setFaqsList(n); }} placeholder="উত্তর (বাংলা)" className="w-full bg-white border border-slate-200 rounded-xl px-3 py-1.5" />
                                    </div>
                                ))}
                            </div>
                            <button type="button" onClick={saveAllSettings} disabled={saving} className="px-6 py-3 rounded-2xl bg-indigo-600 text-white font-extrabold inline-flex items-center gap-2">
                                <Save className="w-4 h-4" />
                                <span>{saving ? 'সেভ হচ্ছে...' : 'রিভিউ ও FAQ সেভ করুন'}</span>
                            </button>
                        </div>
                    </div>
                )}

                {/* TAB: ADMIN ACCOUNT */}
                {tab === 'account' && (
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            router.post('/zhadmin/account', accountForm, { preserveScroll: true });
                        }}
                        className="bg-white rounded-3xl p-6 border border-slate-200 max-w-lg space-y-4"
                    >
                        <h2 className="font-extrabold text-sm text-slate-900">সুপার অ্যাডমিন অ্যাকাউন্ট আপডেট</h2>
                        <div>
                            <label className="block font-bold text-slate-700 mb-1">নাম</label>
                            <input type="text" required value={accountForm.name} onChange={(e) => setAccountForm({ ...accountForm, name: e.target.value })} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-bold" />
                        </div>
                        <div>
                            <label className="block font-bold text-slate-700 mb-1">ইমেইল</label>
                            <input type="email" required value={accountForm.email} onChange={(e) => setAccountForm({ ...accountForm, email: e.target.value })} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-bold" />
                        </div>
                        <div>
                            <label className="block font-bold text-slate-700 mb-1">নতুন পাসওয়ার্ড (পরিবর্তন না করলে খালি রাখুন)</label>
                            <input type="password" value={accountForm.password} onChange={(e) => setAccountForm({ ...accountForm, password: e.target.value })} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-bold" />
                        </div>
                        <button type="submit" className="px-6 py-3 rounded-2xl bg-indigo-600 text-white font-extrabold inline-flex items-center gap-2">
                            <Save className="w-4 h-4" />
                            <span>অ্যাকাউন্ট আপডেট করুন</span>
                        </button>
                    </form>
                )}
            </main>
        </div>
    );
}
