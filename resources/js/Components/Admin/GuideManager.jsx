import React, { useState } from 'react';
import { router } from '@inertiajs/react';
import { Plus, Trash2, Edit3, ArrowUp, ArrowDown, Save, X, ExternalLink, BookOpen } from 'lucide-react';

const safeJson = (raw, fallback = []) => {
    try {
        const parsed = JSON.parse(raw || '[]');
        return Array.isArray(parsed) ? parsed : fallback;
    } catch {
        return fallback;
    }
};

const BLOCK_TYPES = [
    { value: 'heading', label: 'শিরোনাম (Heading H2)' },
    { value: 'text', label: 'সাধারণ অনুচ্ছেদ (Text)' },
    { value: 'image', label: 'ছবি / স্ক্রিনশট (Image)' },
    { value: 'list', label: 'বুলেট লিস্ট (প্রতি লাইনে ১টি)' },
    { value: 'checklist', label: 'চেকলিস্ট (✓ প্রতি লাইনে ১টি)' },
    { value: 'steps', label: 'ধাপে ধাপে কার্ড (প্রতি লাইনে ১টি)' },
    { value: 'table', label: 'টেবিল (| দিয়ে কলাম ভাগ করুন)' },
    { value: 'tip', label: 'টিপ / নোট বক্স (Tip Box)' },
    { value: 'link', label: 'ইন্টারনাল লিংক (Homepage/Demo/Guide)' },
];

export default function GuideManager({ guides = [], categories = [], uploadMediaFile, uploadingIdx }) {
    const [editing, setEditing] = useState(null); // null | 'new' | guide obj
    const [saving, setSaving] = useState(false);

    const emptyForm = {
        title: '',
        slug: '',
        category: categories[0] || 'মাদ্রাসা',
        excerpt: '',
        cover_image: '',
        cover_alt: '',
        cover_caption: '',
        seo_title: '',
        seo_description: '',
        focus_keyword: '',
        og_title: '',
        og_description: '',
        og_image: '',
        canonical_url: '',
        status: 'draft',
        is_featured: false,
    };

    const [form, setForm] = useState(emptyForm);
    const [blocks, setBlocks] = useState([]);
    const [faqs, setFaqs] = useState([]);

    const startCreate = () => {
        setEditing('new');
        setForm(emptyForm);
        setBlocks([{ type: 'heading', text: '' }, { type: 'text', text: '' }]);
        setFaqs([]);
    };

    const startEdit = (g) => {
        setEditing(g);
        setForm({
            title: g.title || '',
            slug: g.slug || '',
            category: g.category || categories[0] || 'মাদ্রাসা',
            excerpt: g.excerpt || '',
            cover_image: g.cover_image || '',
            cover_alt: g.cover_alt || '',
            cover_caption: g.cover_caption || '',
            seo_title: g.seo_title || '',
            seo_description: g.seo_description || '',
            focus_keyword: g.focus_keyword || '',
            og_title: g.og_title || '',
            og_description: g.og_description || '',
            og_image: g.og_image || '',
            canonical_url: g.canonical_url || '',
            status: g.status || 'draft',
            is_featured: Boolean(g.is_featured),
        });
        setBlocks(safeJson(g.blocks_json, []));
        setFaqs(safeJson(g.faq_json, []));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSaving(true);
        const payload = {
            ...form,
            blocks_json: JSON.stringify(blocks),
            faq_json: JSON.stringify(faqs.filter((f) => String(f.q || '').trim() !== '')),
        };
        const opts = {
            preserveScroll: true,
            onSuccess: () => setEditing(null),
            onFinish: () => setSaving(false),
        };
        if (editing === 'new') {
            router.post('/zhadmin/guides', payload, opts);
        } else {
            router.put(`/zhadmin/guides/${editing.id}`, payload, opts);
        }
    };

    const moveBlock = (idx, dir) => {
        const target = idx + dir;
        if (target < 0 || target >= blocks.length) return;
        const next = [...blocks];
        [next[idx], next[target]] = [next[target], next[idx]];
        setBlocks(next);
    };

    const inputCls = 'w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400';
    const labelCls = 'block text-xs font-bold text-slate-700 mb-1';

    if (editing) {
        return (
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 border border-slate-200 space-y-6">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                    <h2 className="font-extrabold text-base text-slate-900">
                        {editing === 'new' ? 'নতুন গাইড তৈরি করুন' : `গাইড সম্পাদনা: ${editing.title}`}
                    </h2>
                    <button type="button" onClick={() => setEditing(null)} className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600">
                        <X className="w-4 h-4" />
                    </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                        <label className={labelCls}>শিরোনাম (Title) *</label>
                        <input type="text" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className={inputCls} />
                    </div>
                    <div>
                        <label className={labelCls}>URL Slug (English, যেমন: madrasa-management-software)</label>
                        <input type="text" required value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} placeholder="madrasa-management-software" className={`${inputCls} font-mono`} />
                    </div>
                    <div>
                        <label className={labelCls}>ক্যাটাগরি</label>
                        <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className={inputCls}>
                            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
                        </select>
                    </div>
                    <div className="sm:col-span-2">
                        <label className={labelCls}>সংক্ষিপ্ত সারাংশ (Excerpt)</label>
                        <textarea rows={2} value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} className={inputCls} />
                    </div>
                    <div>
                        <label className={labelCls}>Cover ছবি আপলোড</label>
                        <input type="file" accept="image/*" onChange={(e) => uploadMediaFile(e.target.files?.[0], 'guide_cov', (url) => setForm({ ...form, cover_image: url }))} className={inputCls} />
                        {uploadingIdx === 'guide_cov' && <span className="text-xs text-indigo-600 font-bold">আপলোড হচ্ছে...</span>}
                        {form.cover_image && <img src={form.cover_image} alt="Cover" className="mt-2 h-24 rounded-xl border object-cover" />}
                    </div>
                    <div className="space-y-3">
                        <div><label className={labelCls}>Cover Alt Text</label><input type="text" value={form.cover_alt} onChange={(e) => setForm({ ...form, cover_alt: e.target.value })} className={inputCls} /></div>
                        <div><label className={labelCls}>Cover Caption</label><input type="text" value={form.cover_caption} onChange={(e) => setForm({ ...form, cover_caption: e.target.value })} className={inputCls} /></div>
                    </div>
                    <div>
                        <label className={labelCls}>অবস্থা (Status)</label>
                        <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className={inputCls}>
                            <option value="draft">Draft (Google-এ যাবে না)</option>
                            <option value="published">Published (লাইভ ও Sitemap)</option>
                        </select>
                    </div>
                    <div className="flex items-center gap-2 pt-5">
                        <input id="feat_chk" type="checkbox" checked={form.is_featured} onChange={(e) => setForm({ ...form, is_featured: e.target.checked })} />
                        <label htmlFor="feat_chk" className="text-sm font-bold text-slate-700">Featured গাইড হিসেবে দেখান</label>
                    </div>
                </div>

                {/* Section-wise Content Blocks */}
                <div className="space-y-3 pt-4 border-t border-slate-100">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-extrabold text-sm text-slate-900">সেকশন-ভিত্তিক কন্টেন্ট ব্লক ({blocks.length})</h3>
                        <button type="button" onClick={() => setBlocks([...blocks, { type: 'text', text: '' }])} className="px-3 py-1.5 rounded-xl bg-indigo-50 text-indigo-700 text-xs font-extrabold inline-flex items-center gap-1">
                            <Plus className="w-3.5 h-3.5" /> <span>নতুন ব্লক যোগ</span>
                        </button>
                    </div>
                    <div className="space-y-3">
                        {blocks.map((b, idx) => (
                            <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <select value={b.type} onChange={(e) => { const n = [...blocks]; n[idx].type = e.target.value; setBlocks(n); }} className="bg-white border border-slate-200 rounded-xl px-3 py-1.5 text-xs font-bold">
                                        {BLOCK_TYPES.map((bt) => <option key={bt.value} value={bt.value}>{bt.label}</option>)}
                                    </select>
                                    <div className="flex items-center gap-1">
                                        <button type="button" onClick={() => moveBlock(idx, -1)} className="p-1.5 rounded-lg bg-white border text-slate-600"><ArrowUp className="w-3.5 h-3.5" /></button>
                                        <button type="button" onClick={() => moveBlock(idx, 1)} className="p-1.5 rounded-lg bg-white border text-slate-600"><ArrowDown className="w-3.5 h-3.5" /></button>
                                        <button type="button" onClick={() => setBlocks(blocks.filter((_, i) => i !== idx))} className="p-1.5 rounded-lg bg-white border text-rose-500"><Trash2 className="w-3.5 h-3.5" /></button>
                                    </div>
                                </div>
                                {b.type === 'image' ? (
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                                        <input type="file" accept="image/*" onChange={(e) => uploadMediaFile(e.target.files?.[0], `blk_${idx}`, (url) => { const n = [...blocks]; n[idx].url = url; setBlocks(n); })} className={inputCls} />
                                        <input type="text" value={b.alt || ''} onChange={(e) => { const n = [...blocks]; n[idx].alt = e.target.value; setBlocks(n); }} placeholder="Alt text" className={inputCls} />
                                        <input type="text" value={b.caption || ''} onChange={(e) => { const n = [...blocks]; n[idx].caption = e.target.value; setBlocks(n); }} placeholder="Caption" className={inputCls} />
                                    </div>
                                ) : b.type === 'link' ? (
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                        <input type="text" value={b.text || ''} onChange={(e) => { const n = [...blocks]; n[idx].text = e.target.value; setBlocks(n); }} placeholder="লিংকের লেখা" className={inputCls} />
                                        <input type="text" value={b.url || ''} onChange={(e) => { const n = [...blocks]; n[idx].url = e.target.value; setBlocks(n); }} placeholder="/#demos অথবা /madrasa-management-software" className={`${inputCls} font-mono`} />
                                    </div>
                                ) : (
                                    <>
                                        {b.type === 'tip' && (
                                            <input type="text" value={b.title || ''} onChange={(e) => { const n = [...blocks]; n[idx].title = e.target.value; setBlocks(n); }} placeholder="টিপ বক্স শিরোনাম (ঐচ্ছিক)" className={inputCls} />
                                        )}
                                        <textarea rows={b.type === 'heading' ? 1 : 3} value={b.text || ''} onChange={(e) => { const n = [...blocks]; n[idx].text = e.target.value; setBlocks(n); }} placeholder="এখানে লিখুন..." className={inputCls} />
                                    </>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* FAQ Section */}
                <div className="space-y-3 pt-4 border-t border-slate-100">
                    <div className="flex items-center justify-between">
                        <h3 className="font-extrabold text-sm text-slate-900">গাইড FAQ ({faqs.length})</h3>
                        <button type="button" onClick={() => setFaqs([...faqs, { q: '', a: '' }])} className="px-3 py-1.5 rounded-xl bg-indigo-50 text-indigo-700 text-xs font-extrabold inline-flex items-center gap-1">
                            <Plus className="w-3.5 h-3.5" /> <span>প্রশ্ন যোগ</span>
                        </button>
                    </div>
                    {faqs.map((fq, fi) => (
                        <div key={fi} className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                            <div className="flex justify-between">
                                <span className="text-xs font-bold">FAQ #{fi + 1}</span>
                                <button type="button" onClick={() => setFaqs(faqs.filter((_, i) => i !== fi))} className="text-rose-500"><Trash2 className="w-4 h-4" /></button>
                            </div>
                            <input type="text" value={fq.q} onChange={(e) => { const n = [...faqs]; n[fi].q = e.target.value; setFaqs(n); }} placeholder="প্রশ্ন" className={inputCls} />
                            <textarea rows={2} value={fq.a} onChange={(e) => { const n = [...faqs]; n[fi].a = e.target.value; setFaqs(n); }} placeholder="উত্তর" className={inputCls} />
                        </div>
                    ))}
                </div>

                {/* Per-Guide SEO */}
                <div className="space-y-3 pt-4 border-t border-slate-100">
                    <h3 className="font-extrabold text-sm text-slate-900">SEO ও Open Graph সেটিংস</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div><label className={labelCls}>SEO Title</label><input type="text" value={form.seo_title} onChange={(e) => setForm({ ...form, seo_title: e.target.value })} className={inputCls} /></div>
                        <div><label className={labelCls}>Focus Keyword</label><input type="text" value={form.focus_keyword} onChange={(e) => setForm({ ...form, focus_keyword: e.target.value })} className={inputCls} /></div>
                        <div className="sm:col-span-2"><label className={labelCls}>Meta Description</label><textarea rows={2} value={form.seo_description} onChange={(e) => setForm({ ...form, seo_description: e.target.value })} className={inputCls} /></div>
                        <div><label className={labelCls}>OG Title</label><input type="text" value={form.og_title} onChange={(e) => setForm({ ...form, og_title: e.target.value })} className={inputCls} /></div>
                        <div><label className={labelCls}>Canonical URL (ঐচ্ছিক)</label><input type="text" value={form.canonical_url} onChange={(e) => setForm({ ...form, canonical_url: e.target.value })} placeholder="https://eduseba.site/..." className={`${inputCls} font-mono`} /></div>
                        <div className="sm:col-span-2"><label className={labelCls}>OG Description</label><textarea rows={2} value={form.og_description} onChange={(e) => setForm({ ...form, og_description: e.target.value })} className={inputCls} /></div>
                    </div>
                </div>

                <div className="flex justify-end gap-3 pt-2">
                    <button type="button" onClick={() => setEditing(null)} className="px-5 py-2.5 rounded-xl bg-slate-100 text-slate-700 text-sm font-bold">বাতিল</button>
                    <button type="submit" disabled={saving} className="px-6 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-extrabold inline-flex items-center gap-2">
                        <Save className="w-4 h-4" /> <span>{saving ? 'সেভ হচ্ছে...' : 'গাইড সংরক্ষণ করুন'}</span>
                    </button>
                </div>
            </form>
        );
    }

    return (
        <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h2 className="font-extrabold text-base text-slate-900 flex items-center gap-2">
                        <BookOpen className="w-5 h-5 text-indigo-600" />
                        <span>গাইড ও আর্টিকেল ম্যানেজার ({guides.length}টি)</span>
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">প্রকাশিত (Published) গাইডগুলো /guide এবং /{`<slug>`} হিসেবে লাইভ হবে ও sitemap.xml-এ স্বয়ংক্রিয়ভাবে যুক্ত হবে।</p>
                </div>
                <button type="button" onClick={startCreate} className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold inline-flex items-center gap-1.5">
                    <Plus className="w-4 h-4" /> <span>নতুন গাইড</span>
                </button>
            </div>

            <div className="divide-y divide-slate-100">
                {guides.map((g) => (
                    <div key={g.id} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                                <span className={`px-2 py-0.5 rounded-full text-[11px] font-extrabold ${g.status === 'published' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-800'}`}>
                                    {g.status === 'published' ? 'Published' : 'Draft'}
                                </span>
                                <span className="px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-[11px] font-bold">{g.category}</span>
                                <span className="font-extrabold text-sm text-slate-900">{g.title}</span>
                            </div>
                            <p className="text-xs font-mono text-slate-400">/{g.slug}</p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                            {g.status === 'published' && (
                                <a href={`/${g.slug}`} target="_blank" rel="noreferrer" className="p-2 rounded-xl bg-slate-100 text-slate-600 hover:text-indigo-600">
                                    <ExternalLink className="w-4 h-4" />
                                </a>
                            )}
                            <button type="button" onClick={() => startEdit(g)} className="px-3 py-1.5 rounded-xl bg-indigo-50 text-indigo-700 text-xs font-extrabold inline-flex items-center gap-1">
                                <Edit3 className="w-3.5 h-3.5" /> <span>এডিট</span>
                            </button>
                            <button type="button" onClick={() => { if (confirm('এই গাইডটি মুছতে চান?')) router.delete(`/zhadmin/guides/${g.id}`, { preserveScroll: true }); }} className="p-2 rounded-xl bg-rose-50 text-rose-600">
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
