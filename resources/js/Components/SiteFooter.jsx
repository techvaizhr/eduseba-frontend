import React from 'react';
import { Link } from '@inertiajs/react';
import { Phone, Mail, MapPin, GraduationCap } from 'lucide-react';
import ScrollProgressTop from '@/Components/ScrollProgressTop';

export default function SiteFooter({ settings = {}, lang = 'bn', onBookDemo = null }) {
    const tr = (bn, en) => (lang === 'en' ? (en || bn) : (bn || en));
    const brandName = (settings.brand_name || 'EduSeba').replace(/EduSheba/gi, 'EduSeba');
    const phone = settings.contact_phone || '01737-930136';
    const email = (settings.contact_email || 'support@eduseba.site').replace('hello@eduseba.com', 'support@eduseba.site');
    const address = tr(
        settings.contact_address_bn || 'Omarpur, Amchattor, Rajshahi 6000',
        settings.contact_address_en || 'Omarpur, Amchattor, Rajshahi 6000'
    );

    return (
        <footer className="bg-slate-950 text-slate-300 border-t border-slate-800 text-xs pb-20 md:pb-0">
            <div className="container mx-auto px-4 max-w-7xl py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {/* Col 1: Logo + About + Contact */}
                <div className="space-y-3">
                    <div className="flex items-center gap-2.5">
                        {settings.brand_logo ? (
                            <img src={settings.brand_logo} alt={brandName} className="h-9 w-auto max-w-[160px] object-contain bg-white rounded-lg px-2 py-1" />
                        ) : (
                            <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
                                <GraduationCap className="w-5 h-5" />
                            </div>
                        )}
                    </div>
                    <p className="text-slate-400 leading-relaxed">
                        {tr(
                            settings.brand_tagline_bn || 'স্কুল, কলেজ, কিন্ডারগার্টেন ও মাদ্রাসার জন্য আধুনিক ডিজিটাল ম্যানেজমেন্ট সফটওয়্যার।',
                            settings.brand_tagline_en || 'Complete management software for Schools, Colleges, Kindergartens & Madrasas.'
                        )}
                    </p>
                    <div className="space-y-1.5 pt-1 text-slate-300">
                        <p className="flex items-center gap-2"><Phone className="w-3.5 h-3.5 text-indigo-400 shrink-0" /> <a href={`tel:${phone.replace(/[^+\d]/g, '')}`} className="hover:text-white font-bold">{phone}</a></p>
                        <p className="flex items-center gap-2"><Mail className="w-3.5 h-3.5 text-indigo-400 shrink-0" /> <a href={`mailto:${email}`} className="hover:text-white">{email}</a></p>
                        <p className="flex items-start gap-2"><MapPin className="w-3.5 h-3.5 text-indigo-400 shrink-0 mt-0.5" /> <span>{address}</span></p>
                    </div>
                </div>

                {/* Col 2: Quick Links */}
                <div className="space-y-2.5">
                    <h4 className="font-extrabold text-white text-sm">{tr('দ্রুত লিংক', 'Quick Links')}</h4>
                    <ul className="space-y-2 text-slate-400">
                        <li><Link href="/" className="hover:text-white transition">{tr('হোম', 'Home')}</Link></li>
                        <li><a href="/#features" className="hover:text-white transition">{tr('ফিচারসমূহ', 'Features')}</a></li>
                        <li><a href="/#demos" className="hover:text-white transition">{tr('লাইভ ডেমো', 'Live Demo')}</a></li>
                        <li><a href="/#pricing" className="hover:text-white transition">{tr('দাম ও প্যাকেজ', 'Pricing')}</a></li>
                        <li><a href="/#faq" className="hover:text-white transition">{tr('প্রশ্নোত্তর', 'FAQ')}</a></li>
                    </ul>
                </div>

                {/* Col 3: Institution Types */}
                <div className="space-y-2.5">
                    <h4 className="font-extrabold text-white text-sm">{tr('প্রতিষ্ঠানের ধরন', 'Institutions')}</h4>
                    <ul className="space-y-2 text-slate-400">
                        <li><a href="/#institution-types" className="hover:text-white transition">{tr('কিন্ডারগার্টেন', 'Kindergarten')}</a></li>
                        <li><a href="/#institution-types" className="hover:text-white transition">{tr('স্কুল', 'School')}</a></li>
                        <li><a href="/#institution-types" className="hover:text-white transition">{tr('কলেজ', 'College')}</a></li>
                        <li><a href="/#institution-types" className="hover:text-white transition">{tr('মাদ্রাসা', 'Madrasa')}</a></li>
                    </ul>
                </div>

                {/* Col 4: Guides & Company */}
                <div className="space-y-2.5">
                    <h4 className="font-extrabold text-white text-sm">{tr('গাইড ও প্রতিষ্ঠান', 'Guides & Info')}</h4>
                    <ul className="space-y-2 text-slate-400">
                        <li><Link href="/guide" className="hover:text-white transition font-bold text-indigo-300">{tr('সব গাইড দেখুন', 'All Guides')}</Link></li>
                        <li><Link href="/about" className="hover:text-white transition">{tr('আমাদের সম্পর্কে', 'About Us')}</Link></li>
                        <li><Link href="/contact" className="hover:text-white transition">{tr('যোগাযোগ', 'Contact')}</Link></li>
                        <li>
                            <button
                                type="button"
                                onClick={() => (onBookDemo ? onBookDemo() : (window.location.href = '/#book-demo'))}
                                className="text-amber-400 hover:text-amber-300 font-extrabold transition"
                            >
                                {tr('ফ্রি ডেমো বুক করুন →', 'Book Free Demo →')}
                            </button>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="border-t border-slate-800/80 py-4 px-4">
                <div className="container mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-3 text-slate-500">
                    <p>© {new Date().getFullYear()} {brandName}. {tr('সর্বস্বত্ব সংরক্ষিত।', 'All rights reserved.')}</p>
                    <div className="flex items-center gap-4">
                        <Link href="/privacy" className="hover:text-white transition">গোপনীয়তা নীতি</Link>
                        <Link href="/terms" className="hover:text-white transition">শর্তাবলী</Link>
                    </div>
                </div>
            </div>
            <ScrollProgressTop />
        </footer>
    );
}
