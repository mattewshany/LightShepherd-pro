
import React, { useState } from 'react';
import { TRANSLATIONS } from '../constants';
import { Language } from '../types';
import { Search, GraduationCap, Loader2, BookOpen, Info, Sparkles, Languages } from 'lucide-react';
import { gemini } from '../services/geminiService';

const RitesGlossary: React.FC<{ language: Language }> = ({ language }) => {
  const t = TRANSLATIONS[language];
  const isRtl = language === 'ar';
  const [term, setTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const [explanation, setExplanation] = useState<{ linguistic: string, church: string, funFact: string } | null>(null);

  const handleExplain = async () => {
    if (!term.trim() || loading) return;
    setLoading(true);
    setExplanation(null);
    try {
      const data = await gemini.explainRitesTerm(term, language);
      setExplanation(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const suggestions = language === 'ar' 
    ? ['ميطانية', 'أنافورا', 'إيبيفانيا', 'أسبسموس', 'أوشية'] 
    : ['Metanoia', 'Anaphora', 'Epiphany', 'Aspasmos', 'Litany'];

  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in duration-700">
      <header className="text-center space-y-4">
        <div className="w-24 h-24 bg-amber-500/10 rounded-[2.5rem] flex items-center justify-center mx-auto border border-amber-500/20 shadow-2xl relative">
          <GraduationCap className="w-12 h-12 text-amber-500" />
          <div className="absolute -top-2 -right-2 bg-amber-500 text-slate-950 p-2 rounded-full shadow-lg">
             <BookOpen className="w-4 h-4" />
          </div>
        </div>
        <h2 className="text-4xl font-black font-serif gold-gradient-text uppercase tracking-widest">{t.teacher.title}</h2>
        <p className="text-slate-400 text-lg italic">{t.teacher.subtitle}</p>
      </header>

      <div className="space-y-6">
        <div className="relative group">
          <input 
            type="text" 
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleExplain()}
            placeholder={t.teacher.placeholder}
            className="w-full bg-slate-900/80 border-2 border-slate-700/50 rounded-[2.5rem] px-10 py-6 pr-24 focus:ring-8 focus:ring-amber-500/10 focus:border-amber-500/50 outline-none transition-all placeholder:text-slate-600 text-xl font-medium shadow-2xl"
          />
          <button 
            onClick={handleExplain}
            disabled={loading || !term.trim()}
            className="absolute right-4 top-4 bottom-4 px-6 bg-amber-500 text-slate-950 rounded-2xl font-black hover:bg-amber-400 transition-all transform hover:scale-105 active:scale-95 disabled:opacity-50 shadow-xl shadow-amber-500/20"
          >
            {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <Search className="w-6 h-6" />}
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">{isRtl ? 'اقتراحات:' : 'Try:'}</span>
          {suggestions.map(s => (
            <button 
              key={s} 
              onClick={() => { setTerm(s); }}
              className="px-4 py-1.5 bg-slate-800/40 border border-slate-700/50 rounded-full text-xs font-bold text-slate-400 hover:text-amber-400 hover:border-amber-500/30 transition-all"
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="relative">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 space-y-4">
            <Loader2 className="w-12 h-12 text-amber-500 animate-spin" />
            <p className="text-slate-500 font-black uppercase tracking-[0.3em] text-sm">{t.teacher.loading}</p>
          </div>
        ) : explanation ? (
          <div className="space-y-8 animate-in slide-in-from-bottom-8 duration-700">
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Linguistic Card */}
                <div className="glass-panel p-8 rounded-[2.5rem] border-amber-500/10 hover:border-amber-500/30 transition-all group overflow-hidden relative">
                   <div className="absolute -top-4 -right-4 p-8 opacity-[0.05] group-hover:opacity-[0.1] transition-opacity">
                      <Languages className="w-24 h-24 text-amber-500" />
                   </div>
                   <div className="flex items-center gap-3 mb-6">
                      <div className="p-2 bg-amber-500/10 rounded-xl text-amber-500"><Languages className="w-5 h-5" /></div>
                      <h4 className="font-black text-xs uppercase tracking-widest text-slate-400">{t.teacher.linguistic}</h4>
                   </div>
                   <p className={`text-lg leading-relaxed text-slate-200 ${isRtl ? 'font-cairo' : 'font-inter'}`}>{explanation.linguistic}</p>
                </div>

                {/* Church Practice Card */}
                <div className="glass-panel p-8 rounded-[2.5rem] border-blue-500/10 hover:border-blue-500/30 transition-all group overflow-hidden relative md:col-span-2">
                   <div className="absolute -top-4 -right-4 p-8 opacity-[0.05] group-hover:opacity-[0.1] transition-opacity">
                      <Info className="w-24 h-24 text-blue-500" />
                   </div>
                   <div className="flex items-center gap-3 mb-6">
                      <div className="p-2 bg-blue-500/10 rounded-xl text-blue-500"><Info className="w-5 h-5" /></div>
                      <h4 className="font-black text-xs uppercase tracking-widest text-slate-400">{t.teacher.church}</h4>
                   </div>
                   <p className={`text-xl leading-relaxed text-slate-100 ${isRtl ? 'font-amiri' : 'font-merriweather'}`}>{explanation.church}</p>
                </div>

                {/* Fun Fact Card */}
                <div className="glass-panel p-8 rounded-[2.5rem] border-amber-500/10 bg-amber-500/5 hover:border-amber-500/30 transition-all group overflow-hidden relative md:col-span-3">
                   <div className="absolute -top-4 -right-4 p-8 opacity-[0.05] group-hover:opacity-[0.1] transition-opacity">
                      <Sparkles className="w-24 h-24 text-amber-500" />
                   </div>
                   <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 bg-amber-500/20 rounded-xl text-amber-500"><Sparkles className="w-5 h-5" /></div>
                      <h4 className="font-black text-xs uppercase tracking-widest text-amber-500/80">{t.teacher.funFact}</h4>
                   </div>
                   <p className={`text-2xl font-black italic text-white ${isRtl ? 'font-cairo' : 'font-inter'}`}>"{explanation.funFact}"</p>
                </div>
             </div>
          </div>
        ) : (
          <div className="text-center py-20 opacity-20">
             <GraduationCap className="w-20 h-20 mx-auto mb-4" />
             <p className="text-xl font-serif">Enter a liturgical term to learn its secrets.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RitesGlossary;
