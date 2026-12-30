import React, { useEffect, useState } from 'react';
import { Link } from '@inertiajs/react';
import { Phone, MessageCircle, CalendarCheck, ExternalLink, GraduationCap, Menu, X } from 'lucide-react';

export default function SiteHeader({
    settings = {},
    lang = 'bn',
    setLang = null,
    onBookDemo = null,
    isHome = false,
}) {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenu, setMobileMenu] = useState(false);
    const tr = (bn, en) => (lang === 'en' ? (en || bn) : (bn || en));

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const brandName = (settings.brand_name || 'EduSeba').replace(/EduSheba/gi, 'EduSeba');
    const phone = settings.contact_phone || '01737-930136';
    const phoneHref = `tel:${String(phone).replace(/[^+\d]/g, '')}`;
    const whatsappClean = String(settings.whatsapp_number || '8801737930136').replace(/[^\d]/g, '');
    const whatsappUrl = `https://wa.me/${whatsappClean}?text=${encodeURIComponent((settings.whatsapp_default_msg || 'আসসালামু আলাইকুম, আমি EduSeba সম্পর্কে জানতে চাই।').replace(/EduSheba/gi, 'EduSeba'))}`;

    const navHref = (hash) => (isHome ? hash : `/${hash}`);

    return (
        <header
            className={`sticky top-0 z-40 border-b border-slate-200/80 transition-all duration-200 ${
                scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-white/95 backdrop-blur-md'
            }`}
        >
            <div className={`container mx-auto px-3 sm:px-4 max-w-7xl flex items-center justify-between gap-2 transition-all duration-200 ${scrolled ? 'h-14' : 'h-16'}`}>
                <Link href="/" className="flex items-center gap-2 min-w-0 shrink-0">
                    {settings.brand_logo ? (
                        <img
                            src={settings.brand_logo}
                            alt={brandName}
                            width={180}
                            height={44}
                            fetchPriority="high"
                            decoding="sync"
                            className={`w-[140px] sm:w-[180px] object-contain object-left transition-all ${scrolled ? 'h-9 sm:h-10' : 'h-10 sm:h-12'}`}
                        />
                    ) : (
                        <div className="flex items-center gap-2">
                            <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
                                <GraduationCap className="w-5 h-5" />
                            </div>
                            <span className="font-black text-lg text-slate-900">{brandName}</span>
                        </div>
                    )}
                </Link>

                <nav className="hidden lg:flex items-center gap-5 text-sm font-extrabold text-slate-700 whitespace-nowrap">
                    <a href={navHref('#institution-types')} className="hover:text-indigo-600 transition">{tr('প্রতিষ্ঠান', 'Institutions')}</a>
                    <a href={navHref('#features')} className="hover:text-indigo-600 transition">{tr('ফিচারসমূহ', 'Features')}</a>
                    <a href={navHref('#demos')} className="hover:text-indigo-600 transition">{tr('ডেমো', 'Demo')}</a>
                    <a href={navHref('#pricing')} className="hover:text-indigo-600 transition">{tr('দাম', 'Pricing')}</a>
                    <Link href="/guide" className="hover:text-indigo-600 transition">{tr('গাইড', 'Guide')}</Link>
                    <a href={navHref('#faq')} className="hover:text-indigo-600 transition">{tr('প্রশ্নোত্তর', 'FAQ')}</a>
                </nav>

                <div className="flex items-center gap-1.5 shrink-0">
                    {/* When NOT scrolled, show WhatsApp & Lang toggle too; when scrolled, keep ONLY logo, menu, Book Demo & Phone icon */}
                    {!scrolled && (
                        <>
                            <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noreferrer"
                                title="WhatsApp"
                                className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-extrabold transition"
                            >
                                <MessageCircle className="w-3.5 h-3.5" />
                                <span className="hidden xl:inline">WhatsApp</span>
                            </a>
                            {setLang && (
                                <button
                                    type="button"
                                    onClick={() => setLang(lang === 'bn' ? 'en' : 'bn')}
                                    className="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-extrabold text-slate-700 transition"
                                >
                                    {lang === 'bn' ? 'EN' : 'বাংলা'}
                                </button>
                            )}
                        </>
                    )}

                    <a
                        href={phoneHref}
                        title={phone}
                        className="inline-flex items-center gap-1.5 p-2 sm:px-2.5 sm:py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-900 transition"
                    >
                        <Phone className="w-4 h-4 text-indigo-600 shrink-0" />
                        {!scrolled && (
                            <span className="hidden md:inline text-xs font-black tabular-nums whitespace-nowrap">{phone}</span>
                        )}
                    </a>

                    {!scrolled && (
                        <a
                            href={navHref('#demos')}
                            className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-indigo-200 text-indigo-700 hover:bg-indigo-50 text-xs font-extrabold transition whitespace-nowrap"
                        >
                            <ExternalLink className="w-3.5 h-3.5" />
                            <span>{tr('ডেমো দেখুন', 'View Demo')}</span>
                        </a>
                    )}

                    <button
                        type="button"
                        onClick={() => (onBookDemo ? onBookDemo() : (window.location.href = '/#book-demo'))}
                        className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold shadow-xs transition whitespace-nowrap"
                    >
                        <CalendarCheck className="w-3.5 h-3.5 shrink-0" />
                        <span>{tr('বুক ডেমো', 'Book Demo')}</span>
                    </button>

                    <button
                        type="button"
                        onClick={() => setMobileMenu((v) => !v)}
                        aria-label="Toggle Menu"
                        className="lg:hidden p-2 rounded-xl bg-slate-100 text-slate-700"
                    >
                        {mobileMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>
                </div>
            </div>

            {mobileMenu && (
                <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1.5 text-sm font-bold text-slate-800">
                    <a href={navHref('#institution-types')} onClick={() => setMobileMenu(false)} className="block py-1.5">{tr('প্রতিষ্ঠান', 'Institutions')}</a>
                    <a href={navHref('#features')} onClick={() => setMobileMenu(false)} className="block py-1.5">{tr('ফিচারসমূহ', 'Features')}</a>
                    <a href={navHref('#demos')} onClick={() => setMobileMenu(false)} className="block py-1.5">{tr('ডেমো', 'Demo')}</a>
                    <a href={navHref('#pricing')} onClick={() => setMobileMenu(false)} className="block py-1.5">{tr('দাম', 'Pricing')}</a>
                    <Link href="/guide" onClick={() => setMobileMenu(false)} className="block py-1.5 text-indigo-700">{tr('গাইড', 'Guide')}</Link>
                    <a href={navHref('#faq')} onClick={() => setMobileMenu(false)} className="block py-1.5">{tr('প্রশ্নোত্তর', 'FAQ')}</a>
                </div>
            )}
        </header>
    );
}
