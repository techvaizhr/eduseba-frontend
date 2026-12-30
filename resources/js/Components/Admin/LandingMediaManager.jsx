import React from 'react';
import { Save } from 'lucide-react';

export default function LandingMediaManager({
    form,
    setForm,
    heroTabs,
    setHeroTabs,
    institutionTypes,
    setInstitutionTypes,
    showcaseTabs,
    setShowcaseTabs,
    onboardingSteps,
    setOnboardingSteps,
    uploadMediaFile,
    uploadingIdx,
    saveAllSettings,
    saving,
}) {
    const inputCls = 'w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-800';
    const labelCls = 'block text-xs font-bold text-slate-700 mb-1';

    return (
        <div className="space-y-6">
            {/* Hero 4 Tabs Screenshots */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-4">
                <h2 className="font-extrabold text-base text-slate-900">Hero ডান পাশের ৪টি Tab ও স্ক্রিনশট</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {heroTabs.map((ht, idx) => (
                        <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5">
                            <input type="text" value={ht.tab || ''} onChange={(e) => { const n = [...heroTabs]; n[idx].tab = e.target.value; setHeroTabs(n); }} placeholder="Tab নাম" className={inputCls} />
                            <input type="text" value={ht.title || ''} onChange={(e) => { const n = [...heroTabs]; n[idx].title = e.target.value; setHeroTabs(n); }} placeholder="শিরোনাম" className={inputCls} />
                            <textarea rows={2} value={ht.desc || ''} onChange={(e) => { const n = [...heroTabs]; n[idx].desc = e.target.value; setHeroTabs(n); }} placeholder="বিবরণ" className={inputCls} />
                            <input type="file" accept="image/*" onChange={(e) => uploadMediaFile(e.target.files?.[0], `ht_${idx}`, (url) => { const n = [...heroTabs]; n[idx].image_url = url; setHeroTabs(n); })} className={inputCls} />
                            {uploadingIdx === `ht_${idx}` && <span className="text-xs text-indigo-600 font-bold">আপলোড হচ্ছে...</span>}
                            {ht.image_url && <img src={ht.image_url} alt={ht.tab} className="h-24 rounded-xl border object-cover" />}
                        </div>
                    ))}
                </div>
            </div>

            {/* 4 Institution Types */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-4">
                <h2 className="font-extrabold text-base text-slate-900">৪ ধরনের প্রতিষ্ঠান কার্ড (কিন্ডারগার্টেন, স্কুল, কলেজ, মাদ্রাসা)</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {institutionTypes.map((it, idx) => (
                        <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5">
                            <input type="text" value={it.type || ''} onChange={(e) => { const n = [...institutionTypes]; n[idx].type = e.target.value; setInstitutionTypes(n); }} placeholder="প্রতিষ্ঠানের ধরন" className={inputCls} />
                            <input type="text" value={it.problem || ''} onChange={(e) => { const n = [...institutionTypes]; n[idx].problem = e.target.value; setInstitutionTypes(n); }} placeholder="১ লাইনে আসল সমস্যা" className={inputCls} />
                            <textarea rows={2} value={it.solution || ''} onChange={(e) => { const n = [...institutionTypes]; n[idx].solution = e.target.value; setInstitutionTypes(n); }} placeholder="সমাধানের বিবরণ" className={inputCls} />
                            <input type="text" value={it.guide_slug || ''} onChange={(e) => { const n = [...institutionTypes]; n[idx].guide_slug = e.target.value; setInstitutionTypes(n); }} placeholder="Guide Slug (যেমন: madrasa-management-software)" className={`${inputCls} font-mono`} />
                            <input type="file" accept="image/*" onChange={(e) => uploadMediaFile(e.target.files?.[0], `inst_${idx}`, (url) => { const n = [...institutionTypes]; n[idx].image_url = url; setInstitutionTypes(n); })} className={inputCls} />
                            {it.image_url && <img src={it.image_url} alt={it.type} className="h-24 rounded-xl border object-cover" />}
                        </div>
                    ))}
                </div>
            </div>

            {/* Software Showcase Tabs */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-4">
                <h2 className="font-extrabold text-base text-slate-900">"Software-টা দেখুন" Showcase Tabs</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {showcaseTabs.map((sc, idx) => (
                        <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5">
                            <input type="text" value={sc.tab || ''} onChange={(e) => { const n = [...showcaseTabs]; n[idx].tab = e.target.value; setShowcaseTabs(n); }} placeholder="Tab নাম" className={inputCls} />
                            <input type="text" value={sc.title || ''} onChange={(e) => { const n = [...showcaseTabs]; n[idx].title = e.target.value; setShowcaseTabs(n); }} placeholder="শিরোনাম" className={inputCls} />
                            <textarea rows={2} value={sc.desc || ''} onChange={(e) => { const n = [...showcaseTabs]; n[idx].desc = e.target.value; setShowcaseTabs(n); }} placeholder="ব্যাখ্যা" className={inputCls} />
                            <input type="text" value={sc.caption || ''} onChange={(e) => { const n = [...showcaseTabs]; n[idx].caption = e.target.value; setShowcaseTabs(n); }} placeholder="ছবির ক্যাপশন" className={inputCls} />
                            <input type="file" accept="image/*" onChange={(e) => uploadMediaFile(e.target.files?.[0], `sc_${idx}`, (url) => { const n = [...showcaseTabs]; n[idx].image_url = url; setShowcaseTabs(n); })} className={inputCls} />
                            {sc.image_url && <img src={sc.image_url} alt={sc.tab} className="h-24 rounded-xl border object-cover" />}
                        </div>
                    ))}
                </div>
            </div>

            {/* Onboarding 3 Steps + Comparison Images + Pricing Notes */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-4">
                <h2 className="font-extrabold text-base text-slate-900">৩ ধাপ স্ক্রিনশট, তুলনা ছবি ও দাম-সংক্রান্ত নোট</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {onboardingSteps.map((st, idx) => (
                        <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                            <input type="text" value={st.title || ''} onChange={(e) => { const n = [...onboardingSteps]; n[idx].title = e.target.value; setOnboardingSteps(n); }} placeholder="ধাপ শিরোনাম" className={inputCls} />
                            <textarea rows={2} value={st.desc || ''} onChange={(e) => { const n = [...onboardingSteps]; n[idx].desc = e.target.value; setOnboardingSteps(n); }} placeholder="বিবরণ" className={inputCls} />
                            <input type="file" accept="image/*" onChange={(e) => uploadMediaFile(e.target.files?.[0], `ob_${idx}`, (url) => { const n = [...onboardingSteps]; n[idx].image_url = url; setOnboardingSteps(n); })} className={inputCls} />
                            {st.image_url && <img src={st.image_url} alt={st.title} className="h-20 rounded-xl border object-cover" />}
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div>
                        <label className={labelCls}>তুলনা — পুরনো খাতা/রেজিস্টার ছবি</label>
                        <input type="file" accept="image/*" onChange={(e) => uploadMediaFile(e.target.files?.[0], 'cmp_old', (url) => setForm({ ...form, comparison_old_image: url }))} className={inputCls} />
                    </div>
                    <div>
                        <label className={labelCls}>তুলনা — মোবাইল SMS ও ড্যাশবোর্ড ছবি</label>
                        <input type="file" accept="image/*" onChange={(e) => uploadMediaFile(e.target.files?.[0], 'cmp_new', (url) => setForm({ ...form, comparison_new_image: url }))} className={inputCls} />
                    </div>
                    <div><label className={labelCls}>AI অ্যাড-অন দাম নোট</label><input type="text" value={form.ai_price_note} onChange={(e) => setForm({ ...form, ai_price_note: e.target.value })} placeholder="আলাদা খরচ (শুধু নিলে)" className={inputCls} /></div>
                    <div><label className={labelCls}>SMS খরচ নোট</label><input type="text" value={form.sms_cost_note} onChange={(e) => setForm({ ...form, sms_cost_note: e.target.value })} className={inputCls} /></div>
                    <div><label className={labelCls}>Setup / Domain খরচ নোট</label><input type="text" value={form.setup_cost_note} onChange={(e) => setForm({ ...form, setup_cost_note: e.target.value })} className={inputCls} /></div>
                    <div><label className={labelCls}>Demo বুক ফর্ম আশ্বাস লেখা</label><input type="text" value={form.form_assurance_text} onChange={(e) => setForm({ ...form, form_assurance_text: e.target.value })} className={inputCls} /></div>
                </div>
            </div>

            {/* Natural Pages Content */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-4">
                <h2 className="font-extrabold text-base text-slate-900">অতিরিক্ত পেজ কন্টেন্ট (/about, /contact, /privacy, /terms)</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2"><label className={labelCls}>আমাদের সম্পর্কে (/about)</label><input type="text" value={form.page_about_title} onChange={(e) => setForm({ ...form, page_about_title: e.target.value })} placeholder="Title" className={inputCls} /><textarea rows={3} value={form.page_about_body} onChange={(e) => setForm({ ...form, page_about_body: e.target.value })} placeholder="Content..." className={inputCls} /></div>
                    <div className="space-y-2"><label className={labelCls}>যোগাযোগ (/contact)</label><input type="text" value={form.page_contact_title} onChange={(e) => setForm({ ...form, page_contact_title: e.target.value })} placeholder="Title" className={inputCls} /><textarea rows={3} value={form.page_contact_body} onChange={(e) => setForm({ ...form, page_contact_body: e.target.value })} placeholder="Content..." className={inputCls} /></div>
                    <div className="space-y-2"><label className={labelCls}>গোপনীয়তা নীতি (/privacy)</label><input type="text" value={form.page_privacy_title} onChange={(e) => setForm({ ...form, page_privacy_title: e.target.value })} placeholder="Title" className={inputCls} /><textarea rows={3} value={form.page_privacy_body} onChange={(e) => setForm({ ...form, page_privacy_body: e.target.value })} placeholder="Content..." className={inputCls} /></div>
                    <div className="space-y-2"><label className={labelCls}>শর্তাবলী (/terms)</label><input type="text" value={form.page_terms_title} onChange={(e) => setForm({ ...form, page_terms_title: e.target.value })} placeholder="Title" className={inputCls} /><textarea rows={3} value={form.page_terms_body} onChange={(e) => setForm({ ...form, page_terms_body: e.target.value })} placeholder="Content..." className={inputCls} /></div>
                </div>
                <button type="button" onClick={saveAllSettings} disabled={saving} className="px-6 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-extrabold inline-flex items-center gap-2">
                    <Save className="w-4 h-4" /> <span>{saving ? 'সেভ হচ্ছে...' : 'সব মিডিয়া ও পেজ সংরক্ষণ করুন'}</span>
                </button>
            </div>
        </div>
    );
}
