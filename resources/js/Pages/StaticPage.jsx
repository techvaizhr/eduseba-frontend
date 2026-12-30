import React, { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import SiteHeader from '@/Components/SiteHeader';
import SiteFooter from '@/Components/SiteFooter';
import { ArrowLeft, Phone, Mail, MapPin, MessageCircle } from 'lucide-react';

export default function StaticPage({ pageKey = 'about', title = '', content = '', settings = {}, seo = {} }) {
    const [lang, setLang] = useState('bn');
    const phone = settings.contact_phone || '01737-930136';
    const email = (settings.contact_email || 'support@eduseba.site').replace('hello@eduseba.com', 'support@eduseba.site');
    const address = settings.contact_address_bn || 'Omarpur, Amchattor, Rajshahi 6000';
    const whatsappClean = String(settings.whatsapp_number || '8801737930136').replace(/[^\d]/g, '');
    const whatsappUrl = `https://wa.me/${whatsappClean}`;

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
            <Head title={seo.title || title} />
            <SiteHeader settings={settings} lang={lang} setLang={setLang} />

            <section className="bg-slate-950 text-white py-10 border-b border-slate-800">
                <div className="container mx-auto px-4 max-w-4xl">
                    <Link href="/" className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-300 hover:text-white mb-3">
                        <ArrowLeft className="w-3.5 h-3.5" /> <span>হোমপেজে ফিরে যান</span>
                    </Link>
                    <h1 className="text-2xl sm:text-3xl font-black">{title}</h1>
                </div>
            </section>

            <main className="flex-1 container mx-auto px-4 max-w-4xl py-10 space-y-6">
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs text-base leading-relaxed text-slate-700 whitespace-pre-line">
                    {content || 'এই পেজের তথ্য অ্যাডমিন প্যানেল (/zhadmin) থেকে সহজেই যুক্ত বা পরিবর্তন করা যাবে।'}
                </div>

                {pageKey === 'contact' && (
                    <div className="bg-white rounded-3xl p-6 border border-slate-200/80 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                        <div className="flex items-center gap-3">
                            <Phone className="w-5 h-5 text-indigo-600 shrink-0" />
                            <div><p className="text-xs text-slate-500 font-bold">ফোন</p><p className="font-extrabold">{phone}</p></div>
                        </div>
                        <div className="flex items-center gap-3">
                            <Mail className="w-5 h-5 text-indigo-600 shrink-0" />
                            <div><p className="text-xs text-slate-500 font-bold">ইমেইল</p><p className="font-extrabold">{email}</p></div>
                        </div>
                        <div className="flex items-center gap-3">
                            <MapPin className="w-5 h-5 text-indigo-600 shrink-0" />
                            <div><p className="text-xs text-slate-500 font-bold">ঠিকানা</p><p className="font-extrabold">{address}</p></div>
                        </div>
                        <div className="sm:col-span-3 pt-2">
                            <a href={whatsappUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-extrabold">
                                <MessageCircle className="w-4 h-4" /> <span>WhatsApp-এ মেসেজ দিন</span>
                            </a>
                        </div>
                    </div>
                )}
            </main>

            <SiteFooter settings={settings} lang={lang} />
        </div>
    );
}
