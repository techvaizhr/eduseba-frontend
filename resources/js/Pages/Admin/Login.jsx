import React, { useState } from 'react';
import { Head, router, usePage } from '@inertiajs/react';
import { GraduationCap, Lock, Eye, EyeOff } from 'lucide-react';

export default function Login({ brandName = 'EduSheba', brandLogo = '' }) {
    const { errors = {} } = usePage().props;
    const [form, setForm] = useState({ email: '', password: '', remember: true });
    const [showPass, setShowPass] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitting(true);
        router.post('/zhadmin/login', form, {
            onFinish: () => setSubmitting(false),
        });
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 flex items-center justify-center p-4">
            <Head title={`${brandName} — Admin Login`} />
            <div className="w-full max-w-md bg-white rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
                <div className="text-center space-y-2">
                    {brandLogo ? (
                        <img src={brandLogo} alt={brandName} className="w-14 h-14 mx-auto rounded-2xl object-contain border border-slate-200 p-1" />
                    ) : (
                        <div className="w-14 h-14 mx-auto rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-md">
                            <GraduationCap className="w-7 h-7" />
                        </div>
                    )}
                    <h1 className="text-xl font-black text-slate-900">{brandName} Admin CMS</h1>
                    <p className="text-xs text-slate-500">ল্যান্ডিং পেজ ও লিড ম্যানেজ করতে লগইন করুন</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                    <div>
                        <label className="block font-bold text-slate-700 mb-1">অ্যাডমিন ইমেইল</label>
                        <input
                            type="email"
                            required
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                            placeholder="admin@edusheba.com"
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 font-semibold"
                        />
                        {errors.email && <p className="text-rose-600 mt-1 font-bold">{errors.email}</p>}
                    </div>
                    <div>
                        <label className="block font-bold text-slate-700 mb-1">পাসওয়ার্ড</label>
                        <div className="relative">
                            <input
                                type={showPass ? 'text' : 'password'}
                                required
                                value={form.password}
                                onChange={(e) => setForm({ ...form, password: e.target.value })}
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 pr-10 font-semibold"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPass(!showPass)}
                                className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-700"
                            >
                                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={submitting}
                        className="w-full py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-md disabled:opacity-50"
                    >
                        <Lock className="w-4 h-4" />
                        <span>{submitting ? 'লগইন হচ্ছে...' : 'লগইন করুন'}</span>
                    </button>
                </form>

                <div className="text-center">
                    <a href="/" className="text-xs font-bold text-indigo-600 hover:underline">← মূল ওয়েবসাইটে ফিরে যান</a>
                </div>
            </div>
        </div>
    );
}
