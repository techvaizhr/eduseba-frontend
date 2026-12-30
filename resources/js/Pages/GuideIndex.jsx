import React, { useMemo, useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import SiteHeader from '@/Components/SiteHeader';
import SiteFooter from '@/Components/SiteFooter';
import { formatBnDate } from '@/utils/formatBnDate';
import { Search, ArrowRight, Calendar, BookOpen, MessageCircle, ExternalLink } from 'lucide-react';

export default function GuideIndex({ guides = [], categories = [], settings = {}, seo = {} }) {
    const [lang, setLang] = useState('bn');
    const [query, setQuery] = useState('');
    const [selectedCat, setSelectedCat] = useState('সব');
    const [visibleCount, setVisibleCount] = useState(9);

    const whatsappClean = String(settings.whatsapp_number || '8801737930136').replace(/[^\d]/g, '');
    const whatsappUrl = `https://wa.me/${whatsappClean}?text=${encodeURIComponent('আসসালামু আলাইকুম, আমি EduSeba সম্পর্কে জানতে চাই।')}`;

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        return guides.filter((g) => {
            if (selectedCat !== 'সব' && g.category !== selectedCat) return false;
            if (!q) return true;
            return (
                String(g.title || '').toLowerCase().includes(q) ||
                String(g.excerpt || '').toLowerCase().includes(q) ||
                String(g.category || '').toLowerCase().includes(q)
            );
        });
    }, [guides, query, selectedCat]);

    const featured = filtered.length > 0 && selectedCat === 'সব' && !query.trim() ? filtered[0] : null;
    const gridItems = featured ? filtered.slice(1, visibleCount + 1) : filtered.slice(0, visibleCount);
    const hasMore = (featured ? filtered.length - 1 : filtered.length) > visibleCount;

    const fmtDate = (d) => formatBnDate(d);

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
            <Head title={seo.title || 'গাইড ও তথ্য — EduSeba'} />
            <SiteHeader settings={settings} lang={lang} setLang={setLang} />

            {/* Dark Navy Header Band */}
            <section className="bg-slate-950 text-white py-12 border-b border-slate-800">
                <div className="container mx-auto px-4 max-w-6xl text-center space-y-2.5">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-200 text-xs font-bold">
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>EduSeba রিসোর্স</span>
                    </span>
                    <h1 className="text-2xl sm:text-4xl font-black">গাইড ও তথ্য</h1>
                    <p className="text-sm text-slate-300 max-w-2xl mx-auto">
                        স্কুল, কলেজ, কিন্ডারগার্টেন ও মাদ্রাসা ডিজিটালভাবে পরিচালনা, হাজিরা, ফি-বকেয়া এবং অনলাইন ভর্তির সম্পূর্ণ নির্দেশিকা।
                    </p>
                </div>
            </section>

            {/* Search & Categories */}
            <section className="container mx-auto px-4 max-w-7xl py-8 space-y-6 flex-1">
                <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-xs space-y-4">
                    <div className="relative max-w-xl">
                        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                            type="search"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="গাইড খুঁজুন (যেমন: মাদ্রাসা, হাজিরা, ভর্তি...)"
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm font-semibold focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none"
                        />
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {['সব', ...categories].map((cat) => (
                            <button
                                key={cat}
                                type="button"
                                onClick={() => { setSelectedCat(cat); setVisibleCount(9); }}
                                className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition ${
                                    selectedCat === cat
                                        ? 'bg-indigo-600 text-white shadow-xs'
                                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                                }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {filtered.length === 0 ? (
                    <div className="bg-white rounded-3xl p-12 border border-dashed border-slate-300 text-center space-y-2">
                        <p className="text-base font-extrabold text-slate-700">কোনো গাইড পাওয়া যায়নি</p>
                        <p className="text-xs text-slate-500">অন্য কোনো শব্দ বা ক্যাটাগরি নির্বাচন করে দেখুন।</p>
                    </div>
                ) : (
                    <div className="space-y-8">
                        {/* Featured Card */}
                        {featured && (
                            <Link
                                href={`/${featured.slug}`}
                                className="group bg-white rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-xl transition overflow-hidden grid grid-cols-1 lg:grid-cols-12"
                            >
                                <div className="lg:col-span-6 bg-slate-100 aspect-video lg:aspect-auto relative overflow-hidden">
                                    {featured.cover_image ? (
                                        <img
                                            src={featured.cover_image}
                                            alt={featured.cover_alt || featured.title}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                    ) : (
                                        <div className="w-full h-full min-h-[220px] bg-gradient-to-br from-indigo-950 to-slate-900 flex items-center justify-center text-indigo-300">
                                            <BookOpen className="w-12 h-12" />
                                        </div>
                                    )}
                                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-indigo-600 text-white text-xs font-extrabold">
                                        {featured.category}
                                    </span>
                                </div>
                                <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-4">
                                    <div className="space-y-3">
                                        {featured.published_at && (
                                            <p className="text-xs font-bold text-slate-500 flex items-center gap-1.5">
                                                <Calendar className="w-3.5 h-3.5" /> {fmtDate(featured.published_at)}
                                            </p>
                                        )}
                                        <h2 className="text-xl sm:text-2xl font-black text-slate-900 group-hover:text-indigo-600 transition">
                                            {featured.title}
                                        </h2>
                                        {featured.excerpt && (
                                            <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">{featured.excerpt}</p>
                                        )}
                                    </div>
                                    <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-indigo-600">
                                        <span>বিস্তারিত পড়ুন</span>
                                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                    </span>
                                </div>
                            </Link>
                        )}

                        {/* 3-Col Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {gridItems.map((g) => (
                                <Link
                                    key={g.id}
                                    href={`/${g.slug}`}
                                    className="group bg-white rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col"
                                >
                                    <div className="aspect-video bg-slate-100 relative overflow-hidden">
                                        {g.cover_image ? (
                                            <img
                                                src={g.cover_image}
                                                alt={g.cover_alt || g.title}
                                                loading="lazy"
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                            />
                                        ) : (
                                            <div className="w-full h-full bg-gradient-to-br from-slate-800 to-indigo-950 flex items-center justify-center text-indigo-300">
                                                <BookOpen className="w-9 h-9" />
                                            </div>
                                        )}
                                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-900/80 text-white text-[11px] font-extrabold">
                                            {g.category}
                                        </span>
                                    </div>
                                    <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                                        <div className="space-y-2">
                                            <h3 className="font-extrabold text-base text-slate-900 group-hover:text-indigo-600 transition leading-snug">
                                                {g.title}
                                            </h3>
                                            {g.excerpt && (
                                                <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed">{g.excerpt}</p>
                                            )}
                                        </div>
                                        <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                                            <span className="text-slate-400 font-semibold">{fmtDate(g.published_at)}</span>
                                            <span className="font-extrabold text-indigo-600 inline-flex items-center gap-1">
                                                <span>বিস্তারিত পড়ুন</span>
                                                <ArrowRight className="w-3.5 h-3.5" />
                                            </span>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>

                        {hasMore && (
                            <div className="text-center pt-2">
                                <button
                                    type="button"
                                    onClick={() => setVisibleCount((v) => v + 9)}
                                    className="px-6 py-3 rounded-2xl bg-white border border-slate-200 hover:border-indigo-300 text-slate-800 font-extrabold text-sm shadow-xs transition"
                                >
                                    আরও গাইড দেখুন
                                </button>
                            </div>
                        )}
                    </div>
                )}

                {/* Dark CTA Strip */}
                <div className="rounded-3xl bg-slate-950 text-white p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div>
                        <h3 className="text-lg sm:text-xl font-black">আপনার প্রতিষ্ঠানে EduSeba লাইভ দেখতে চান?</h3>
                        <p className="text-xs sm:text-sm text-slate-300 mt-1">ফ্রি ডেমো দেখুন অথবা সরাসরি WhatsApp-এ কথা বলুন।</p>
                    </div>
                    <div className="flex flex-wrap gap-3 shrink-0">
                        <a href="/#demos" className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs inline-flex items-center gap-1.5">
                            <ExternalLink className="w-4 h-4" /> <span>ডেমো দেখুন</span>
                        </a>
                        <a href={whatsappUrl} target="_blank" rel="noreferrer" className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-xs inline-flex items-center gap-1.5">
                            <MessageCircle className="w-4 h-4" /> <span>WhatsApp</span>
                        </a>
                    </div>
                </div>
            </section>

            <SiteFooter settings={settings} lang={lang} />
        </div>
    );
}
