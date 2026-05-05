

import React from 'react';

const InputField = ({ label, value, onChange, placeholder }) => {
    return (
        <div className="flex flex-col gap-2">
            {/* Label: Large and Extra Bold */}
            <label className="text-base font-black text-slate-300 uppercase tracking-widest ml-1">
                {label}
            </label>
            <input
                type="number"
                value={value}
                placeholder={placeholder}
                onChange={(e) => onChange(e.target.value)}
                required
                /* Input Text: Large and Bold */
                className="bg-slate-950 border-2 border-slate-800 text-white p-5 rounded-2xl outline-none focus:border-emerald-500 transition-all text-xl font-bold"
            />
        </div>
    );
};

export default InputField;