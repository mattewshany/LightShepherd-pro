
import React, { useState } from 'react';
import { TRANSLATIONS } from '../constants';
import { Language } from '../types';
import { Heart, Loader2, BookOpen, Quote, ShieldCheck } from 'lucide-react';
import { gemini } from '../services/geminiService';

const SpiritualAdvice: React.FC<{ language: Language }> = ({ language }) => {
  const t = TRANSLATIONS[language];
  const [selectedState, setSelectedState] = useState<string | null>(null);
  const [advice, setAdvice] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchAdvice = async (state: string) => {
    setSelectedState(state);
    setLoading(true);
    try {
      const result = await gemini.getAdvice(state, language);
      setAdvice(result);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12">
      <header className="text-center space-y-4">
        <div className="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center mx-auto border border-red-500/20">
          <Heart className="w-10 h-10 text-red-500 animate-pulse" />
        </div>
        <h2 className="text-4xl font-bold text-amber-500">{t.advice.title}</h2>
        <p className="text-slate-400 text-lg">{t.advice.heading}</p>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {t.advice.states.map(state => (
          <button
            key={state}
            onClick={() => fetchAdvice(state)}
            className={`p-6 rounded-3xl glass-panel border-2 transition-all font-black text-lg ${selectedState === state ? 'border-amber-500 bg-amber-500/10 text-amber-500' : 'border-slate-800 text-slate-500 hover:border-slate-700 hover:text-slate-300'}`}
          >
            {state}
          </button>
        ))}
      </div>

      <div className="relative">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <Loader2 className="w-12 h-12 text-amber-500 animate-spin" />
            <p className="text-slate-500 font-bold uppercase tracking-[0.2em]">{language === 'ar' ? 'تأمل إلهي...' : 'Divine Meditation...'}</p>
          </div>
        ) : advice ? (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000 glass-panel rounded-[3rem] p-10 md:p-16 border-amber-500/20 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-10 opacity-5">
              <BookOpen className="w-64 h-64 text-amber-500" />
            </div>
            
            <div className="relative z-10 space-y-10">
              <div className="flex items-center gap-4 text-amber-500 mb-6">
                <Quote className="w-8 h-8 rotate-180" />
                <h3 className="text-2xl font-black uppercase tracking-widest">{t.advice.adviceTitle}</h3>
              </div>

              <div className="prose prose-invert max-w-none prose-p:text-xl prose-p:leading-relaxed prose-strong:text-amber-500">
                <div 
                  className={`whitespace-pre-wrap leading-loose ${language === 'ar' ? 'font-amiri text-2xl' : 'font-merriweather text-xl'}`}
                  dangerouslySetInnerHTML={{ __html: advice.replace(/\n\n/g, '<br/><br/>').replace(/\*\*(.*?)\*\*/g, '<strong class="text-amber-400">$1</strong>') }}
                />
              </div>

              <div className="pt-10 border-t border-slate-700/50 flex items-center gap-3 text-slate-500 italic">
                <ShieldCheck className="w-5 h-5 text-amber-500/50" />
                <span>Meditate on these words in peace.</span>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default SpiritualAdvice;
