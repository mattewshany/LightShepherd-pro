
import React, { useState, useEffect } from 'react';
import { TRANSLATIONS } from '../constants';
import { Language } from '../types';
import { Sparkles, Loader2, RefreshCw, Quote, Heart, Zap } from 'lucide-react';
import { gemini } from '../services/geminiService';
import { database } from '../services/databaseService';

const SmartInsight: React.FC<{ language: Language }> = ({ language }) => {
  const t = TRANSLATIONS[language];
  const isRtl = language === 'ar';
  const [insight, setInsight] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchInsight = async () => {
    const profile = database.getProfile();
    if (profile.history.length === 0) return;
    setLoading(true);
    try {
      const data = await gemini.generateSmartInsight(profile.history, language);
      setInsight(data);
    } catch (e) {
      console.error('Failed to analyze spiritual path', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInsight();
  }, []);

  if (!insight && !loading) return null;

  return (
    <div className="max-w-6xl mx-auto px-4 mb-12 animate-in fade-in slide-in-from-top-8 duration-700">
      <div className="glass-panel rounded-[3rem] p-8 md:p-12 border-amber-500/30 bg-gradient-to-br from-amber-500/5 via-transparent to-indigo-500/5 shadow-2xl relative overflow-hidden group divine-border-top">
        {/* Animated Orbs */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 blur-[100px] rounded-full -mr-20 -mt-20 group-hover:bg-amber-500/20 transition-all duration-700" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500/10 blur-[100px] rounded-full -ml-20 -mb-20" />
        
        <div className="relative z-10 space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="p-4 bg-amber-500/20 rounded-2xl shadow-xl shadow-amber-500/10 border border-amber-500/30">
                <Sparkles className="w-8 h-8 text-amber-400" />
              </div>
              <div>
                <h3 className="text-2xl font-black font-serif gold-gradient-text uppercase tracking-widest leading-none">
                  {t.insight.title}
                </h3>
                <div className="flex items-center gap-2 mt-2">
                   <Zap className="w-3 h-3 text-amber-500" />
                   <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
                     {t.insight.interest}: <span className="text-amber-500/80">{insight?.user_current_interest || '...'}</span>
                   </span>
                </div>
              </div>
            </div>
            
            <button 
              onClick={fetchInsight}
              disabled={loading}
              className="px-6 py-2.5 bg-slate-800/50 border border-slate-700/50 rounded-full text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-amber-400 hover:border-amber-500/30 transition-all flex items-center gap-2 group/btn"
            >
              <RefreshCw className={`w-3 h-3 ${loading ? 'animate-spin' : 'group-hover/btn:rotate-180 transition-transform duration-500'}`} />
              {t.insight.refresh}
            </button>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-12 space-y-4">
              <Loader2 className="w-10 h-10 text-amber-500 animate-spin" />
              <p className="text-slate-500 font-black uppercase tracking-[0.4em] text-[10px]">{t.insight.loading}</p>
            </div>
          ) : insight && (
            <div className="animate-in fade-in duration-1000 space-y-6">
               <div className="relative">
                  <Quote className={`absolute -top-4 ${isRtl ? '-right-6' : '-left-6'} w-12 h-12 text-amber-500/10 rotate-180`} />
                  <div className="text-center md:text-left space-y-4">
                     <h4 className={`text-2xl md:text-3xl font-black text-white ${isRtl ? 'font-amiri' : 'font-merriweather'}`}>
                        {insight.notification_title}
                     </h4>
                     <p className={`text-lg md:text-xl font-bold leading-relaxed text-slate-200 ${isRtl ? 'font-cairo' : 'font-inter'}`}>
                        {insight.notification_body}
                     </p>
                  </div>
               </div>

               <div className="flex items-center justify-between pt-6 border-t border-white/5">
                  <div className="flex items-center gap-2 px-4 py-1.5 bg-amber-500/10 rounded-full border border-amber-500/20">
                     <Heart className="w-3 h-3 text-amber-500 fill-amber-500" />
                     <span className="text-[10px] font-black text-amber-500/80 uppercase tracking-widest">{t.insight.score}: {insight.relevance_score}/10</span>
                  </div>
                  <p className="text-[10px] font-black text-slate-600 uppercase tracking-[0.5em] italic">Personalized for you</p>
               </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SmartInsight;
