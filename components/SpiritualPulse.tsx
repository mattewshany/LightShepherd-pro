
import React, { useState, useEffect, useRef } from 'react';
import { TRANSLATIONS } from '../constants';
import { Language } from '../types';
import { Activity, Sparkles, Loader2, Quote, Heart, Zap, Send, MessageCircle } from 'lucide-react';
import { gemini } from '../services/geminiService';

const SpiritualPulse: React.FC<{ language: Language }> = ({ language }) => {
  const t = TRANSLATIONS[language];
  const isRtl = language === 'ar';
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ suggested_emotion: string, verse: string, reference: string, brief_message: string } | null>(null);
  
  // Use ReturnType<typeof setTimeout> instead of NodeJS.Timeout to resolve the namespace error in browser environments
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleAnalyze = async (val: string) => {
    if (!val.trim() || val.length < 3) return;
    setLoading(true);
    try {
      const data = await gemini.analyzeSpiritualIntent(val, language);
      setResult(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    if (input.trim().length > 5) {
      timerRef.current = setTimeout(() => {
        handleAnalyze(input);
      }, 1500);
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [input]);

  const handleStartClick = (start: string) => {
    setInput(start + " ");
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in duration-700">
      <header className="text-center space-y-4">
        <div className="w-24 h-24 bg-blue-500/10 rounded-[2.5rem] flex items-center justify-center mx-auto border border-blue-500/20 shadow-2xl relative group">
          <Activity className="w-12 h-12 text-blue-500 group-hover:scale-110 transition-transform duration-500" />
          <div className="absolute inset-0 bg-blue-500/5 rounded-[2.5rem] animate-ping opacity-20" />
        </div>
        <h2 className="text-4xl font-black font-serif gold-gradient-text uppercase tracking-widest">{t.pulse.title}</h2>
        <p className="text-slate-400 text-lg italic">{t.pulse.subtitle}</p>
      </header>

      <div className="space-y-8">
        <div className="glass-panel p-8 rounded-[3rem] border-slate-700/50 shadow-2xl space-y-6">
          <p className="text-xs font-black text-slate-500 uppercase tracking-widest text-center">{t.pulse.instruction}</p>
          
          <div className="flex flex-wrap items-center justify-center gap-3">
            {t.pulse.starts.map(s => (
              <button 
                key={s} 
                onClick={() => handleStartClick(s)}
                className="px-6 py-2 bg-slate-800/50 border border-slate-700/50 rounded-full text-xs font-bold text-slate-400 hover:text-blue-400 hover:border-blue-500/30 transition-all transform hover:scale-105"
              >
                {s}
              </button>
            ))}
          </div>

          <div className="relative">
            <textarea 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="..."
              className="w-full bg-slate-950 border-2 border-slate-800 rounded-[2rem] px-10 py-8 focus:ring-8 focus:ring-blue-500/10 focus:border-blue-500/50 outline-none transition-all placeholder:text-slate-800 text-xl font-medium resize-none h-40 shadow-inner"
            />
            <div className="absolute right-6 bottom-6 flex items-center gap-3">
              {loading && <Loader2 className="w-5 h-5 text-blue-500 animate-spin" />}
              <button 
                onClick={() => handleAnalyze(input)}
                className="p-4 bg-blue-500 text-slate-950 rounded-2xl hover:bg-blue-400 transition transform hover:scale-110 active:scale-95 shadow-xl shadow-blue-500/20"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="relative min-h-[300px]">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 space-y-4">
              <div className="relative">
                <Activity className="w-16 h-16 text-blue-500/20" />
                <Loader2 className="absolute inset-0 w-16 h-16 text-blue-500 animate-spin" />
              </div>
              <p className="text-slate-500 font-black uppercase tracking-[0.4em] text-xs animate-pulse">{t.pulse.loading}</p>
            </div>
          ) : result ? (
            <div className="animate-in slide-in-from-bottom-8 duration-700 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Emotion Identification */}
                <div className="glass-panel p-8 rounded-[2.5rem] border-blue-500/20 bg-blue-500/5 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-8 opacity-[0.05] group-hover:scale-110 transition-transform">
                    <Heart className="w-24 h-24 text-blue-500" />
                  </div>
                  <div className="flex items-center gap-3 mb-4">
                    <Zap className="w-4 h-4 text-blue-500" />
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">{t.pulse.emotion}</span>
                  </div>
                  <p className="text-3xl font-black text-blue-400 capitalize">{result.suggested_emotion}</p>
                </div>

                {/* Brief Heavenly Message */}
                <div className="glass-panel p-8 rounded-[2.5rem] border-amber-500/20 bg-amber-500/5 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-8 opacity-[0.05] group-hover:scale-110 transition-transform">
                    <MessageCircle className="w-24 h-24 text-amber-500" />
                  </div>
                  <div className="flex items-center gap-3 mb-4">
                    <Sparkles className="w-4 h-4 text-amber-500" />
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">{t.pulse.message}</span>
                  </div>
                  <p className={`text-xl font-bold italic text-slate-200 leading-relaxed ${isRtl ? 'font-cairo' : 'font-inter'}`}>{result.brief_message}</p>
                </div>

                {/* Main Verse Card */}
                <div className="glass-panel p-10 md:p-14 rounded-[3.5rem] border-amber-500/30 md:col-span-2 shadow-2xl relative overflow-hidden group divine-border-top">
                   <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-transparent pointer-events-none" />
                   <div className="absolute -top-10 -right-10 p-20 opacity-[0.03] group-hover:rotate-12 transition-transform">
                      <Quote className="w-64 h-64 text-amber-500" />
                   </div>
                   
                   <div className="relative z-10 space-y-6 text-center">
                      <h3 className="text-[10px] font-black uppercase tracking-[0.6em] text-amber-500/60">{t.pulse.resultTitle}</h3>
                      <p className={`text-3xl md:text-4xl font-bold leading-relaxed text-slate-100 ${isRtl ? 'font-amiri' : 'font-merriweather'}`}>
                        "{result.verse}"
                      </p>
                      <p className="text-amber-500 font-black tracking-[0.4em] uppercase text-sm">
                        — {result.reference}
                      </p>
                   </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 opacity-10">
               <Activity className="w-32 h-32 mb-6" />
               <p className="text-2xl font-serif">Awaiting your spiritual expression...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SpiritualPulse;
