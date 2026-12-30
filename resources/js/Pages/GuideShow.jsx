import React, { useMemo, useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import SiteHeader from '@/Components/SiteHeader';
import SiteFooter from '@/Components/SiteFooter';
import { formatBnDate } from '@/utils/formatBnDate';
import {
    Calendar,
    ChevronRight,
    ChevronDown,
    ChevronUp,
    CheckCircle2,
    Lightbulb,
    ListChecks,
    Phone,
    MessageCircle,
    ExternalLink,
    ArrowLeft,
    BookOpen,
} from 'lucide-react';

const safeJson = (raw, fallback = []) => {
    try {
        const parsed = JSON.parse(raw || '[]');
        return Array.isArray(parsed) ? parsed : fallback;
    } catch {
        return fallback;
    }
};

export default function GuideShow({ guide = {}, relatedGuides = [], settings = {}, seo = {} }) {
    const [lang, setLang] = useState('bn');
    const [tocOpen, setTocOpen] = useState(false);
    const [openFaq, setOpenFaq] = useState(0);

    const blocks = useMemo(() => safeJson(guide.blocks_json, []), [guide.blocks_json]);
    const faqs = useMemo(() => safeJson(guide.faq_json, []), [guide.faq_json]);

    const headings = useMemo(() => {
        return blocks
            .map((b, i) => ({ ...b, idx: i }))
            .filter((b) => b.type === 'heading' && String(b.text || '').trim() !== '');
    }, [blocks]);

    const phone = settings.contact_phone || '01737-930136';
    const phoneHref = `tel:${String(phone).replace(/[^+\d]/g, '')}`;
    const whatsappClean = String(settings.whatsapp_number || '8801737930136').replace(/[^\d]/g, '');
    const whatsappUrl = `https://wa.me/${whatsappClean}?text=${encodeURIComponent(`আসসালামু আলাইকুম, আমি "${guide.title}" গাইড পড়ে EduSeba সম্পর্কে জানতে চাই।`)}`;
    const fmtDate = (d) => formatBnDate(d);

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
            <Head title={seo.title || guide.title} />
            <SiteHeader settings={settings} lang={lang} setLang={setLang} />

            <main className="flex-1 container mx-auto px-4 max-w-6xl py-8 space-y-8">
                {/* Breadcrumb */}
                <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs font-bold text-slate-500">
                    <Link href="/" className="hover:text-indigo-600">হোম</Link>
                    <ChevronRight className="w-3.5 h-3.5" />
                    <Link href="/guide" className="hover:text-indigo-600">গাইড</Link>
                    <ChevronRight className="w-3.5 h-3.5" />
                    <span className="text-slate-800 truncate max-w-[260px] sm:max-w-md">{guide.title}</span>
                </nav>

                {/* Article Header */}
                <header className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-4">
                    <div className="flex flex-wrap items-center gap-3 text-xs">
                        <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 font-extrabold">
                            {guide.category}
                        </span>
                        {guide.published_at && (
                            <span className="text-slate-500 font-semibold flex items-center gap-1">
                                <Calendar className="w-3.5 h-3.5" /> প্রকাশিত: {fmtDate(guide.published_at)}
                            </span>
                        )}
                        {guide.updated_at && (
                            <span className="text-slate-400 font-semibold">
                                • আপডেট: {fmtDate(guide.updated_at)}
                            </span>
                        )}
                    </div>
                    <h1 className="text-2xl sm:text-4xl font-black text-slate-900 leading-tight">{guide.title}</h1>
                    {guide.excerpt && <p className="text-base text-slate-600 leading-relaxed">{guide.excerpt}</p>}
                    {guide.cover_image && (
                        <figure className="pt-2">
                            <img
                                src={guide.cover_image}
                                alt={guide.cover_alt || guide.title}
                                className="w-full max-h-[460px] object-cover rounded-2xl border border-slate-200"
                            />
                            {guide.cover_caption && (
                                <figcaption className="text-xs text-slate-500 text-center mt-2">{guide.cover_caption}</figcaption>
                            )}
                        </figure>
                    )}
                </header>

                {/* Content + Sticky TOC */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* Mobile Collapsible TOC */}
                    {headings.length > 0 && (
                        <div className="lg:hidden bg-white rounded-2xl border border-slate-200 p-4">
                            <button
                                type="button"
                                onClick={() => setTocOpen((v) => !v)}
                                className="w-full flex items-center justify-between font-extrabold text-sm text-slate-900"
                            >
                                <span>এই লেখায় যা আছে ({headings.length})</span>
                                {tocOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                            </button>
                            {tocOpen && (
                                <ul className="mt-3 space-y-2 text-sm border-t border-slate-100 pt-3">
                                    {headings.map((h) => (
                                        <li key={h.idx}>
                                            <a href={`#sec-${h.idx}`} onClick={() => setTocOpen(false)} className="text-indigo-700 font-semibold hover:underline block">
                                                • {h.text}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    )}

                    {/* Main Article Blocks */}
                    <article className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6 text-base leading-relaxed text-slate-700">
                        {blocks.length === 0 ? (
                            <p className="text-slate-400 text-sm">এই গাইডের কন্টেন্ট শীঘ্রই যুক্ত করা হবে।</p>
                        ) : (
                            blocks.map((b, idx) => {
                                if (b.type === 'heading') {
                                    return (
                                        <h2 key={idx} id={`sec-${idx}`} className="text-xl sm:text-2xl font-black text-slate-900 pt-3 border-t border-slate-100 first:border-t-0 first:pt-0 scroll-mt-20">
                                            {b.text}
                                        </h2>
                                    );
                                }
                                if (b.type === 'text') {
                                    return <p key={idx} className="whitespace-pre-line">{b.text}</p>;
                                }
                                if (b.type === 'image' && b.url) {
                                    return (
                                        <figure key={idx} className="my-2">
                                            <img src={b.url} alt={b.alt || b.caption || guide.title} loading="lazy" className="w-full h-auto rounded-2xl border border-slate-200" />
                                            {b.caption && <figcaption className="text-xs text-slate-500 text-center mt-2">{b.caption}</figcaption>}
                                        </figure>
                                    );
                                }
                                if (b.type === 'list') {
                                    const items = String(b.text || '').split('\n').map((s) => s.trim()).filter(Boolean);
                                    return (
                                        <ul key={idx} className="list-disc pl-6 space-y-1.5">
                                            {items.map((it, i) => <li key={i}>{it}</li>)}
                                        </ul>
                                    );
                                }
                                if (b.type === 'checklist') {
                                    const items = String(b.text || '').split('\n').map((s) => s.trim()).filter(Boolean);
                                    return (
                                        <ul key={idx} className="space-y-2 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                                            {items.map((it, i) => (
                                                <li key={i} className="flex items-start gap-2.5 text-sm font-semibold text-slate-800">
                                                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                                                    <span>{it}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    );
                                }
                                if (b.type === 'steps') {
                                    const items = String(b.text || '').split('\n').map((s) => s.trim()).filter(Boolean);
                                    return (
                                        <div key={idx} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                            {items.map((it, i) => (
                                                <div key={i} className="p-4 rounded-2xl bg-indigo-50/60 border border-indigo-100 flex items-start gap-3">
                                                    <span className="w-7 h-7 rounded-xl bg-indigo-600 text-white text-xs font-black flex items-center justify-center shrink-0">
                                                        {i + 1}
                                                    </span>
                                                    <span className="text-sm font-bold text-slate-800">{it}</span>
                                                </div>
                                            ))}
                                        </div>
                                    );
                                }
                                if (b.type === 'table') {
                                    const rows = String(b.text || '').split('\n').map((r) => r.trim()).filter(Boolean).map((r) => r.split('|').map((c) => c.trim()));
                                    if (rows.length === 0) return null;
                                    const [head, ...body] = rows;
                                    return (
                                        <div key={idx} className="overflow-x-auto rounded-2xl border border-slate-200">
                                            <table className="w-full text-sm text-left">
                                                <thead className="bg-slate-100 text-slate-800 font-extrabold">
                                                    <tr>{head.map((c, ci) => <th key={ci} className="px-4 py-2.5">{c}</th>)}</tr>
                                                </thead>
                                                <tbody className="divide-y divide-slate-100">
                                                    {body.map((r, ri) => (
                                                        <tr key={ri}>{r.map((c, ci) => <td key={ci} className="px-4 py-2.5">{c}</td>)}</tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    );
                                }
                                if (b.type === 'tip') {
                                    return (
                                        <div key={idx} className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-950 text-sm flex items-start gap-3">
                                            <Lightbulb className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                                            <div>
                                                {b.title && <p className="font-extrabold mb-1">{b.title}</p>}
                                                <p className="whitespace-pre-line">{b.text}</p>
                                            </div>
                                        </div>
                                    );
                                }
                                if (b.type === 'link' && b.url) {
                                    return (
                                        <div key={idx}>
                                            <Link href={b.url} className="inline-flex items-center gap-1.5 text-sm font-extrabold text-indigo-600 hover:underline">
                                                <span>{b.text || b.url}</span>
                                                <ChevronRight className="w-4 h-4" />
                                            </Link>
                                        </div>
                                    );
                                }
                                return null;
                            })
                        )}

                        {/* Mid/End CTA Box */}
                        <div className="mt-8 p-6 rounded-3xl bg-slate-950 text-white space-y-3">
                            <h3 className="text-lg font-black">নিজের প্রতিষ্ঠানে দেখতে চান?</h3>
                            <p className="text-xs sm:text-sm text-slate-300">ফ্রি ডেমো দেখুন অথবা সরাসরি আমাদের টিমের সাথে কথা বলুন: {phone}</p>
                            <div className="flex flex-wrap gap-3 pt-1">
                                <a href="/#demos" className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold inline-flex items-center gap-1.5">
                                    <ExternalLink className="w-4 h-4" /> <span>ডেমো দেখুন</span>
                                </a>
                                <a href={whatsappUrl} target="_blank" rel="noreferrer" className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-extrabold inline-flex items-center gap-1.5">
                                    <MessageCircle className="w-4 h-4" /> <span>WhatsApp করুন</span>
                                </a>
                                <a href={phoneHref} className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-extrabold inline-flex items-center gap-1.5">
                                    <Phone className="w-4 h-4" /> <span>{phone}</span>
                                </a>
                            </div>
                        </div>

                        {/* Guide FAQ */}
                        {faqs.length > 0 && (
                            <section className="pt-4 space-y-3">
                                <h2 className="text-xl font-black text-slate-900">সচরাচর জিজ্ঞাসিত প্রশ্ন (FAQ)</h2>
                                <div className="space-y-2.5">
                                    {faqs.map((fq, i) => (
                                        <div key={i} className="rounded-2xl border border-slate-200 overflow-hidden">
                                            <button
                                                type="button"
                                                onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                                                className="w-full px-4 py-3 text-left font-extrabold text-sm text-slate-900 flex items-center justify-between gap-2 bg-slate-50"
                                            >
                                                <span>{fq.q}</span>
                                                {openFaq === i ? <ChevronUp className="w-4 h-4 shrink-0" /> : <ChevronDown className="w-4 h-4 shrink-0" />}
                                            </button>
                                            {openFaq === i && (
                                                <div className="px-4 py-3 text-sm text-slate-600 bg-white border-t border-slate-100">{fq.a}</div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}
                    </article>

                    {/* Desktop Sticky TOC + Quick CTA */}
                    <aside className="hidden lg:block lg:col-span-4 sticky top-20 space-y-4">
                        {headings.length > 0 && (
                            <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-xs space-y-3">
                                <h3 className="font-extrabold text-sm text-slate-900 flex items-center gap-2">
                                    <ListChecks className="w-4 h-4 text-indigo-600" />
                                    <span>এই লেখায় যা আছে</span>
                                </h3>
                                <ul className="space-y-2 text-xs">
                                    {headings.map((h) => (
                                        <li key={h.idx}>
                                            <a href={`#sec-${h.idx}`} className="text-slate-600 hover:text-indigo-600 font-bold block leading-snug">
                                                • {h.text}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                        <div className="bg-indigo-950 text-white rounded-3xl p-5 space-y-3">
                            <p className="font-extrabold text-sm">ফ্রি ডেমো দেখতে চান?</p>
                            <p className="text-xs text-indigo-200">আপনার প্রতিষ্ঠানের জন্য EduSeba কীভাবে কাজ করবে তা সরাসরি দেখে নিন।</p>
                            <a href="/#book-demo" className="block w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-center text-xs font-extrabold">
                                বুক ডেমো
                            </a>
                        </div>
                    </aside>
                </div>

                {/* Related Guides */}
                {relatedGuides.length > 0 && (
                    <section className="space-y-4 pt-4">
                        <div className="flex items-center justify-between">
                            <h2 className="text-xl font-black text-slate-900">আরও গাইড</h2>
                            <div className="flex items-center gap-3 text-xs font-extrabold">
                                <Link href="/" className="text-slate-600 hover:text-indigo-600 inline-flex items-center gap-1"><ArrowLeft className="w-3.5 h-3.5" /> হোমপেজ</Link>
                                <Link href="/guide" className="text-indigo-600 hover:underline">সব গাইড দেখুন →</Link>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                            {relatedGuides.map((rg) => (
                                <Link key={rg.id} href={`/${rg.slug}`} className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden hover:shadow-lg transition">
                                    <div className="aspect-video bg-slate-100">
                                        {rg.cover_image ? (
                                            <img src={rg.cover_image} alt={rg.cover_alt || rg.title} loading="lazy" className="w-full h-full object-cover" />
                                        ) : (
                                            <div className="w-full h-full bg-slate-900 flex items-center justify-center text-indigo-300"><BookOpen className="w-7 h-7" /></div>
                                        )}
                                    </div>
                                    <div className="p-4 space-y-1">
                                        <span className="text-[11px] font-extrabold text-indigo-600">{rg.category}</span>
                                        <h3 className="font-extrabold text-sm text-slate-900 line-clamp-2">{rg.title}</h3>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </section>
                )}
            </main>

            <SiteFooter settings={settings} lang={lang} />
        </div>
    );
}
