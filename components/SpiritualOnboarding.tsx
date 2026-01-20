
import React, { useState } from 'react';
import { TRANSLATIONS } from '../constants';
import { Language } from '../types';
import { Sparkles, Loader2, Send, Star, Zap, Heart } from 'lucide-react';
import { gemini } from '../services/geminiService';

interface OnboardingProps {
  language: Language;
  onComplete: (data: any) => void;
}

const SpiritualOnboarding: React.FC<OnboardingProps> = ({ language, onComplete }) => {
  const t = TRANSLATIONS[language];
  const isRtl = language === 'ar';
  const [goal, setGoal] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any | null>(null);

  const handleSubmit = async () => {
    if (!goal.trim() || goal.length < 5) return;
    setLoading(true);
    try {
      const analysis = await gemini.analyzeSpiritualGoal(goal, language);
      setResult(analysis);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleFinish = () => {
    onComplete({ ...result, completed: true });
  };

  if (result) {
    return (
      <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-slate-950">
        <div className="glass-panel w-full max-w-2xl p-10 md:p-14 rounded-[4rem] text-center space-y-10 animate-in zoom-in duration-700 divine-border-top">
          <div 
            onClick={handleFinish}
            className="w-24 h-24 bg-amber-500/10 rounded-full flex items-center justify-center mx-auto border border-amber-500/30 shadow-2xl divine-glow cursor-pointer hover:scale-110 transition-transform"
          >
            <Star className="w-12 h-12 text-amber-500 animate-pulse" />
          </div>
          
          <div className="space-y-6">
            <h2 
              onClick={handleFinish}
              className="text-4xl font-black font-serif gold-gradient-text uppercase tracking-widest leading-relaxed cursor-pointer hover:opacity-80 transition-opacity"
            >
              {result.welcome_message}
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8">
              <div 
                onClick={handleFinish}
                className="p-8 bg-slate-900/50 rounded-[2.5rem] border border-white/5 space-y-3 cursor-pointer hover:bg-slate-800/80 transition-all transform hover:scale-[1.02] active:scale-95 group"
              >
                 <Zap className="w-6 h-6 text-amber-500 mx-auto group-hover:animate-bounce" />
                 <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">{t.onboarding.category}</p>
                 <p className="text-xl font-bold text-amber-400">{result.user_category}</p>
              </div>
              <div 
                onClick={handleFinish}
                className="p-8 bg-slate-900/50 rounded-[2.5rem] border border-white/5 space-y-3 cursor-pointer hover:bg-slate-800/80 transition-all transform hover:scale-[1.02] active:scale-95 group"
              >
                 <Heart className="w-6 h-6 text-red-500 mx-auto group-hover:animate-ping" />
                 <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">{t.onboarding.focus}</p>
                 <p className="text-xl font-bold text-red-400">{result.primary_focus}</p>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-2 pt-4">
              {result.recommended_tags.map((tag: string) => (
                <span key={tag} className="px-4 py-1.5 bg-amber-500/10 border border-amber-500/20 text-[10px] font-black uppercase tracking-widest text-amber-500 rounded-full">
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          <button 
            onClick={handleFinish}
            className="w-full py-5 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 rounded-[2rem] font-black hover:from-amber-400 hover:to-amber-500 transition transform hover:scale-105 active:scale-95 shadow-xl shadow-amber-500/20 uppercase tracking-[0.3em] text-sm"
          >
            {isRtl ? 'آمين، ابدأ الرحلة' : 'Amen, Begin Journey'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-slate-950">
      <div className="glass-panel w-full max-w-2xl p-10 md:p-16 rounded-[4rem] space-y-12 animate-in slide-in-from-bottom-12 duration-1000 divine-border-top">
        <div className="text-center space-y-4">
          <Sparkles className="w-16 h-16 text-amber-500 mx-auto drop-shadow-[0_0_15px_rgba(245,158,11,0.5)]" />
          <h2 className="text-4xl font-black font-serif gold-gradient-text uppercase tracking-widest leading-relaxed">
            {t.onboarding.question}
          </h2>
        </div>

        <div className="relative group">
          <textarea 
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            placeholder={t.onboarding.placeholder}
            className="w-full bg-slate-900 border-2 border-slate-800 rounded-[2.5rem] px-10 py-10 focus:ring-8 focus:ring-amber-500/10 focus:border-amber-500/50 outline-none transition-all placeholder:text-slate-800 text-xl font-medium resize-none h-48 shadow-inner"
          />
          <div className="absolute right-8 bottom-8">
            <button 
              onClick={handleSubmit}
              disabled={loading || goal.length < 5}
              className="p-5 bg-amber-500 text-slate-950 rounded-2xl hover:bg-amber-400 transition transform hover:scale-110 active:scale-95 shadow-xl shadow-amber-500/20 disabled:opacity-20"
            >
              {loading ? <Loader2 className="w-8 h-8 animate-spin" /> : <Send className="w-8 h-8" />}
            </button>
          </div>
        </div>

        {loading && (
          <div className="flex flex-col items-center gap-4 animate-pulse">
            <div className="flex gap-2">
              <div className="w-2 h-2 bg-amber-500 rounded-full animate-bounce" />
              <div className="w-2 h-2 bg-amber-500 rounded-full animate-bounce delay-100" />
              <div className="w-2 h-2 bg-amber-500 rounded-full animate-bounce delay-200" />
            </div>
            <p className="text-[10px] font-black text-slate-600 uppercase tracking-[0.6em]">{t.onboarding.loading}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SpiritualOnboarding;
