import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export default function ScrollProgressTop() {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const onScroll = () => {
            const doc = document.documentElement;
            const total = doc.scrollHeight - window.innerHeight;
            if (total <= 0) {
                setProgress(0);
                return;
            }
            const pct = Math.min(100, Math.max(0, (window.scrollY / total) * 100));
            setProgress(pct);
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const radius = 20;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (progress / 100) * circumference;

    return (
        <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            title="উপরে যান"
            aria-label="উপরে যান"
            className="fixed bottom-16 right-4 md:bottom-5 md:right-5 z-40 w-12 h-12 rounded-full bg-white text-slate-900 shadow-xl border border-slate-200 flex items-center justify-center hover:scale-105 transition-transform"
        >
            <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 48 48" aria-hidden="true">
                <circle
                    cx="24"
                    cy="24"
                    r={radius}
                    fill="none"
                    stroke="#e2e8f0"
                    strokeWidth="3.5"
                />
                <circle
                    cx="24"
                    cy="24"
                    r={radius}
                    fill="none"
                    stroke="#ef4444"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    className="transition-[stroke-dashoffset] duration-100"
                />
            </svg>
            <ArrowUp className="w-5 h-5 relative z-10 text-slate-800" />
        </button>
    );
}
