

import React from 'react';
import { Leaf, Languages } from 'lucide-react';

const Navbar = ({ lang, setLang, t }) => {
    return (
        <nav className="flex justify-between items-center mb-12">
            <div className="flex items-center gap-4">
                {/* 1. Icon Container: Larger and more rounded */}
                <div className="bg-emerald-500 p-3 rounded-2xl shadow-xl shadow-emerald-500/20">
                    <Leaf className="text-slate-950" size={32} strokeWidth={3} />
                </div>

                {/* 2. Title: Extra Large and Black font weight */}
                <h1 className="text-3xl font-black text-white tracking-tighter">
                    {t.title}
                </h1>
            </div>

            {/* 3. Language Toggle: Bigger padding, thicker borders, and Bold text */}
            <button
                onClick={() => setLang(lang === 'en' ? 'kn' : 'en')}
                className="flex items-center gap-3 bg-slate-900 hover:bg-slate-800 px-6 py-3 rounded-2xl border-2 border-slate-800 transition-all text-lg font-black text-emerald-500 shadow-xl"
            >
                <Languages size={24} strokeWidth={3} />
                <span className="tracking-wide">
                    {lang === 'en' ? "ಕನ್ನಡ" : "English"}
                </span>
            </button>
        </nav>
    );
};

export default Navbar;