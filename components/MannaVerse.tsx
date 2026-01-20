
import React, { useEffect, useState } from 'react';
import { TRANSLATIONS } from '../constants';
import { Language } from '../types';
import { Share2, Quote, Sparkles, Loader2, Heart, ArrowRight, ArrowLeft, Church } from 'lucide-react';
import { gemini } from '../services/geminiService';

const MannaVerse: React.FC<{ language: Language, onClose: () => void, onGoToDashboard: () => void }> = ({ language, onClose, onGoToDashboard }) => {
  const t = TRANSLATIONS[language];
  const isRtl = language === 'ar';
  const [verseData, setVerseData] = useState<{verse: string, reference: string, whisper: string} | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchManna = async () => {
      try {
        const data = await gemini.fetchDailyManna(language);
        setVerseData(data);
      } catch (e) {
        console.error('Failed to fetch daily manna', e);
      } finally {
        setLoading(false);
      }
    };
    fetchManna();
  }, [language]);

  const handleShare = async () => {
    if (navigator.share && verseData) {
      try {
        await navigator.share({
          title: 'Daily Manna Blessing',
          text: `"${verseData.verse}" — ${verseData.reference}`,
          url: window.location.href
        });
      } catch (e) { console.debug('Share failed'); }
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-950/95 backdrop-blur-2xl transition-all duration-700">
      <div className="glass-panel w-full max-w-xl p-10 md:p-14 rounded-[4rem] text-center space-y-10 animate-slide-up divine-border-top relative overflow-hidden group">
        
        {/* Divine Background Element */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500/0 via-amber-500/50 to-amber-500/0" />
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-amber-500/5 blur-[100px] rounded-full pointer-events-none" />

        {loading ? (
          <div className="py-20 flex flex-col items-center justify-center gap-6">
            <Loader2 className="w-16 h-16 text-amber-500 animate-spin" />
            <p className="text-slate-500 font-black uppercase tracking-[0.4em] text-xs animate-pulse">
              {t.manna.loading}
            </p>
          </div>
        ) : verseData ? (
          <div className="animate-in fade-in zoom-in duration-1000 space-y-10">
            <div className="w-20 h-20 bg-amber-500/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-amber-500/20 shadow-2xl divine-glow transform group-hover:scale-110 transition-transform">
              <Quote className="w-10 h-10 text-amber-500" />
            </div>

            <div className="space-y-6">
              <h2 className="text-[10px] font-black uppercase tracking-[0.6em] text-amber-500/60 font-inter">
                {t.manna.title}
              </h2>
              <div className="space-y-4">
                <p className={`text-2xl md:text-3xl font-bold leading-relaxed text-slate-100 ${isRtl ? 'font-amiri' : 'font-merriweather'}`}>
                  "{verseData.verse}"
                </p>
                <p className="text-amber-500 font-black tracking-[0.3em] uppercase text-sm">
                  — {verseData.reference}
                </p>
              </div>
            </div>

            {/* The Whisper Part */}
            <div className="relative p-8 bg-slate-900/60 rounded-[2.5rem] border border-white/5 space-y-3">
              <div className="flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">
                <Sparkles className="w-3 h-3 text-amber-500/50" />
                {t.manna.whisper}
              </div>
              <p className={`text-lg italic text-slate-300 leading-relaxed ${isRtl ? 'font-cairo' : 'font-inter'}`}>
                {verseData.whisper}
              </p>
            </div>

            {/* PRIMARY ENTRANCE BUTTON */}
            <div className="pt-4 space-y-6">
              <button 
                onClick={onGoToDashboard}
                className="w-full py-6 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 rounded-[2.5rem] font-black hover:from-amber-400 hover:to-amber-500 transition-all transform hover:scale-[1.03] active:scale-95 shadow-[0_20px_50px_rgba(245,158,11,0.3)] uppercase tracking-[0.3em] text-sm flex items-center justify-center gap-4 group/btn"
              >
                <Church className="w-5 h-5 group-hover/btn:scale-110 transition-transform" />
                <span>{t.auth.login}</span>
                {isRtl ? (
                  <ArrowLeft className="w-5 h-5 group-hover/btn:-translate-x-1 transition-transform" />
                ) : (
                  <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                )}
              </button>

              <div className="flex flex-col sm:flex-row gap-4 w-full">
                <button 
                  onClick={handleShare}
                  className="flex-1 py-4 bg-slate-800/80 rounded-[1.5rem] font-bold flex items-center justify-center gap-3 hover:bg-slate-700 transition transform hover:scale-105 active:scale-95 text-slate-300 uppercase tracking-widest text-[10px] border border-white/5"
                >
                  <Share2 className="w-4 h-4" />
                  {t.manna.share}
                </button>
                <button 
                  onClick={onClose}
                  className="flex-1 py-4 bg-slate-950/50 border border-slate-800 rounded-[1.5rem] font-black hover:bg-slate-900 transition transform hover:scale-105 active:scale-95 text-slate-500 uppercase tracking-[0.2em] text-[10px]"
                >
                  {isRtl ? 'آمين (إغلاق)' : 'Amen (Close)'}
                </button>
              </div>
            </div>
          </div>
        ) : (
           <div className="py-10 space-y-4">
              <Heart className="w-16 h-16 text-red-500/20 mx-auto" />
              <p className="text-slate-500">Peace be with you. Please try again.</p>
              <button onClick={onClose} className="px-8 py-3 bg-slate-800 rounded-full text-xs font-black uppercase tracking-widest">Close</button>
           </div>
        )}
      </div>
    </div>
  );
};

export default MannaVerse;
