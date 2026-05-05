


import React, { useState } from 'react';
import Navbar from './components/Navbar';
import InputField from './components/InputField';
import ResultCard from './components/ResultCard';
import { translations } from './utils/constants';

function App() {
  const [lang, setLang] = useState('en');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const [formData, setFormData] = useState({
    crop: 'Arecanut',
    n: '',
    p: '',
    k: '',
    ph: '',
    area: '1',
    area_unit: 'Acre'
  });

  const t = translations[lang];

  const handleSubmit = async () => {
    if (!formData.n || !formData.p || !formData.k || !formData.ph || !formData.area) {
      alert(lang === 'en' ? "Please fill all fields" : "ದಯವಿಟ್ಟು ಎಲ್ಲಾ ಕ್ಷೇತ್ರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('http://127.0.0.1:8000/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          crop: formData.crop,
          n: parseFloat(formData.n),
          p: parseFloat(formData.p),
          k: parseFloat(formData.k),
          ph: parseFloat(formData.ph),
          humidity: 50.0,
          area: parseFloat(formData.area),
          area_unit: formData.area_unit,
          lang: lang
        }),
      });

      if (!response.ok) throw new Error("Backend not responding");

      const data = await response.json();

      setResult({
        diagnosis: data.detected_deficiency,
        recommendations: data.fertilizer_report,
        amendments: data.soil_amendments,
        weather: data.weather_tip,
        summary: data.summary
      });

    } catch (error) {
      console.error("Error:", error);
      alert(lang === 'en' ? "Connection failed. Is the server running?" : "ಸಂಪರ್ಕ ವಿಫಲವಾಗಿದೆ. ಸರ್ವರ್ ಚಾಲನೆಯಲ್ಲಿದೆಯೇ?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 p-6 md:p-12 text-slate-200">
      <div className="max-w-4xl mx-auto">
        <Navbar lang={lang} setLang={setLang} t={t} />

        <div className="bg-slate-900/40 border-2 border-slate-800 p-10 rounded-[3rem] shadow-2xl backdrop-blur-md">

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10 border-b-2 border-slate-800 pb-10">
            <div className="flex flex-col gap-3 text-left">
              <label className="text-base font-black text-slate-300 uppercase tracking-widest ml-1">
                {t.crop}
              </label>
              <select
                value={formData.crop}
                onChange={(e) => setFormData({ ...formData, crop: e.target.value })}
                className="bg-slate-950 border-2 border-slate-800 text-white p-5 rounded-2xl outline-none focus:border-emerald-500 transition-all text-xl font-bold appearance-none cursor-pointer"
              >
                {t.crops.map((c, index) => (
                  <option key={index} value={translations.en.crops[index]}>{c}</option>
                ))}
              </select>
            </div>

            <InputField
              label={lang === 'en' ? "Area / Number" : "ಕ್ಷೇತ್ರ / ಸಂಖ್ಯೆ"}
              value={formData.area}
              onChange={(val) => setFormData({ ...formData, area: val })}
              placeholder="e.g. 5"
            />

            <div className="flex flex-col gap-3 text-left">
              <label className="text-base font-black text-slate-300 uppercase tracking-widest ml-1">
                {lang === 'en' ? "Unit" : "ಘಟಕ"}
              </label>
              <select
                value={formData.area_unit}
                onChange={(e) => setFormData({ ...formData, area_unit: e.target.value })}
                className="bg-slate-950 border-2 border-slate-800 text-white p-5 rounded-2xl outline-none focus:border-emerald-500 transition-all text-xl font-bold appearance-none cursor-pointer"
              >
                <option value="Acre">{lang === 'en' ? "Acre" : "ಎಕರೆ"}</option>
                <option value="Hectare">{lang === 'en' ? "Hectare" : "ಹೆಕ್ಟೇರ್"}</option>
                <option value="Trees">{lang === 'en' ? "Number of Trees" : "ಮರಗಳ ಸಂಖ್ಯೆ"}</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            <InputField label={t.nitrogen} value={formData.n} onChange={(val) => setFormData({ ...formData, n: val })} />
            <InputField label={t.phosphorus} value={formData.p} onChange={(val) => setFormData({ ...formData, p: val })} />
            <InputField label={t.potassium} value={formData.k} onChange={(val) => setFormData({ ...formData, k: val })} />
            <InputField label={t.ph} value={formData.ph} onChange={(val) => setFormData({ ...formData, ph: val })} />
          </div>

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full mt-10 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-2xl font-black py-6 rounded-3xl transition-all shadow-2xl shadow-emerald-500/20 disabled:opacity-50 flex justify-center items-center gap-3 uppercase tracking-tighter"
          >
            {loading ? (
              <div className="w-8 h-8 border-4 border-slate-950 border-t-transparent rounded-full animate-spin"></div>
            ) : t.button}
          </button>
        </div>

        {result && <ResultCard result={result} t={t} />}
      </div>
    </div>
  );
}

export default App;

