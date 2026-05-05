import React from 'react';
import { Printer, CheckCircle, AlertTriangle, Droplets, Leaf, Scale } from 'lucide-react';

const ResultCard = ({ result, t }) => {
    if (!result || !result.diagnosis) return null;

    const isHealthy = result.diagnosis.toLowerCase().includes("healthy") ||
        result.diagnosis.includes("ಆರೋಗ್ಯಕರ");

    return (
        <div className="mt-10 bg-slate-900 border-2 border-slate-800 rounded-[3rem] overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-500">
            <div className={`${isHealthy ? 'bg-emerald-500' : 'bg-amber-500'} p-8 flex justify-between items-center text-slate-950`}>
                <div className="flex items-center gap-4">
                    {isHealthy ? <CheckCircle size={36} strokeWidth={3} /> : <AlertTriangle size={36} strokeWidth={3} />}
                    <h2 className="text-2xl font-black uppercase tracking-tighter">
                        {isHealthy ? t.analysis_optimal : t.analysis_action}
                    </h2>
                </div>
                <button
                    onClick={() => window.print()}
                    className="bg-slate-950/20 p-3 rounded-full hover:bg-slate-950/40 transition-all"
                >
                    <Printer size={24} strokeWidth={3} />
                </button>
            </div>

            <div className="p-10">
                <div className="mb-10 border-b-2 border-slate-800 pb-8">
                    <p className="text-white text-xl font-black uppercase tracking-wide mb-4 text-left">
                        {t.detected_condition}
                    </p>
                    <h1 className="text-5xl md:text-7xl font-black text-white leading-tight text-left mb-4">
                        {result.diagnosis}
                    </h1>
                    <div className="mt-6 flex items-center gap-3 text-emerald-400 text-xl font-bold">
                        <Scale size={24} strokeWidth={3} />
                        <span>{t.calculation_based}: {result.summary}</span>
                    </div>
                </div>

                <div className="mb-10 text-left">
                    <p className="text-white text-xl font-black uppercase tracking-wide mb-6">
                        {t.recommended_fertilizers}
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {result.recommendations && result.recommendations.map((val, index) => (
                            <div key={index} className="bg-slate-800/40 border-2 border-slate-800 p-8 rounded-[2rem] group hover:border-emerald-500/50 transition-all">
                                <p className="text-emerald-500 font-black text-lg uppercase mb-2 tracking-widest">{val.name}</p>
                                <p className="text-white text-5xl font-black">
                                    {val.amount} <span className="text-xl font-bold text-slate-500">{val.unit}</span>
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {result.amendments && result.amendments.length > 0 && (
                    <div className="mb-10 p-8 bg-amber-500/5 border-2 border-amber-500/20 rounded-[2.5rem]">
                        <p className="text-amber-500 text-lg font-black uppercase mb-6 flex items-center gap-3 tracking-wide">
                            <AlertTriangle size={24} strokeWidth={3} /> {t.critical_correction}
                        </p>
                        <div className="space-y-4">
                            {result.amendments.map((item, i) => (
                                <div key={i} className="flex justify-between items-center bg-slate-950/60 p-6 rounded-3xl border border-slate-800">
                                    <div className="text-left">
                                        <p className="text-white text-2xl font-black">{item.name}</p>
                                        <p className="text-slate-400 text-lg font-bold">{item.reason}</p>
                                    </div>
                                    <p className="text-amber-400 font-black text-4xl">{item.amount} {item.unit}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                    <div className="bg-emerald-500/5 border-2 border-emerald-500/20 p-8 rounded-[2.5rem]">
                        <div className="flex items-center gap-3 mb-4 text-emerald-400">
                            <Leaf size={28} strokeWidth={3} />
                            <span className="font-black uppercase text-lg tracking-wide">{t.farming_tip}</span>
                        </div>
                        <p className="text-slate-100 leading-relaxed text-2xl font-bold italic">
                            {t.tip_text || "Ensure even distribution of fertilizers around the base of the plants for maximum absorption."}
                        </p>
                    </div>

                    <div className="bg-blue-500/5 border-2 border-blue-500/10 p-8 rounded-[2.5rem]">
                        <div className="flex items-center gap-3 mb-4 text-blue-400">
                            <Droplets size={28} strokeWidth={3} />
                            <span className="font-black uppercase text-lg tracking-wide">{t.weather_alert}</span>
                        </div>
                        <p className="text-slate-100 leading-relaxed text-2xl font-bold italic">
                            {result.weather}
                        </p>
                    </div>
                </div>

                <p className="text-slate-500 text-sm mt-12 text-center font-bold uppercase tracking-[0.3em]">
                    {t.footer_brand}
                </p>
            </div>
        </div>
    );
};

export default ResultCard;