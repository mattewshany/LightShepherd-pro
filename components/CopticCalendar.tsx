
import React, { useState, useEffect } from 'react';
import { TRANSLATIONS } from '../constants';
import { Language } from '../types';
import { Calendar as CalendarIcon, Loader2, BookOpen, Star, User, Zap, Target, ScrollText, CheckCircle } from 'lucide-react';
import { gemini } from '../services/geminiService';

const CopticCalendar: React.FC<{ language: Language }> = ({ language }) => {
  const t = TRANSLATIONS[language];
  const isRtl = language === 'ar';
  const [selectedDate, setSelectedDate] = useState(new Date().toDateString());
  const [synaxarium, setSynaxarium] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchSynaxarium = async (date: string) => {
    setLoading(true);
    try {
      const data = await gemini.fetchSynaxarium(date, language);
      setSynaxarium(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSynaxarium(selectedDate);
  }, [language, selectedDate]);

  const days = Array.from({ length: 30 }, (_, i) => i + 1);

  return (
    <div className="space-y-12 max-w-6xl mx-auto animate-in fade-in duration-700">
      <header className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="p-4 bg-teal-500/10 border border-teal-500/30 rounded-2xl shadow-xl shadow-teal-500/5">
            <CalendarIcon className="w-8 h-8 text-teal-400" />
          </div>
          <div>
            <h2 className="text-3xl font-bold gold-gradient-text uppercase tracking-widest">{t.calendar.title}</h2>
            <p className="text-slate-500 text-sm font-medium">{t.calendar.synaxarium}</p>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Calendar Grid (3 Columns) */}
        <div className="lg:col-span-4 lg:sticky lg:top-24 h-fit space-y-6">
          <div className="glass-panel p-8 rounded-[3rem] border-slate-700/50 bg-slate-900/40 shadow-2xl">
            <div className="grid grid-cols-5 gap-3">
              {days.map(d => (
                <button 
                  key={d}
                  onClick={() => setSelectedDate(`Day ${d} of current month`)}
                  className={`aspect-square rounded-2xl flex items-center justify-center font-black transition-all border-2 text-sm ${selectedDate.includes(d.toString()) ? 'border-teal-500 bg-teal-500/10 text-teal-400 shadow-[0_0_20px_rgba(20,184,166,0.2)]' : 'border-slate-800 text-slate-600 hover:border-slate-700 hover:text-slate-400'}`}
                >
                  {d}
                </button>
              ))}
            </div>
            <div className="mt-10 pt-8 border-t border-slate-800/50 text-center">
              <p className="text-[10px] font-black text-slate-600 uppercase tracking-[0.4em] mb-2">Selected Date</p>
              <p className="text-teal-500 font-black tracking-widest text-lg uppercase">{selectedDate}</p>
            </div>
          </div>
        </div>

        {/* Synaxarium Content (8 Columns) */}
        <div className="lg:col-span-8 space-y-10">
          {loading ? (
            <div className="glass-panel rounded-[3.5rem] min-h-[500px] flex flex-col items-center justify-center py-20 gap-6">
              <Loader2 className="w-16 h-16 text-teal-500 animate-spin" />
              <p className="text-slate-500 font-black uppercase tracking-[0.4em] text-xs">{t.calendar.loading}</p>
            </div>
          ) : synaxarium.length > 0 ? (
            <div className="space-y-12">
              <h3 className="text-2xl font-black text-teal-500/80 flex items-center gap-4 uppercase tracking-[0.2em]">
                <Star className="w-6 h-6 fill-teal-500/20" />
                {t.calendar.today}
              </h3>
              
              {synaxarium.map((event, i) => (
                <div key={i} className="glass-panel rounded-[3.5rem] border-teal-500/10 hover:border-teal-500/30 transition-all duration-500 shadow-[0_20px_50px_rgba(0,0,0,0.4)] animate-in slide-in-from-bottom-8 overflow-hidden group">
                  {/* Hero Header */}
                  <div className="bg-gradient-to-r from-teal-500/20 to-transparent p-10 md:p-14 border-b border-white/5">
                    <div className="flex items-center gap-6">
                      <div className="w-16 h-16 bg-teal-500 rounded-3xl flex items-center justify-center shadow-2xl shadow-teal-500/30 transform group-hover:rotate-6 transition-transform">
                        <User className="w-8 h-8 text-slate-950" />
                      </div>
                      <div>
                        <p className="text-[10px] font-black text-teal-500 uppercase tracking-[0.5em] mb-1">{t.calendar.hero}</p>
                        <h4 className={`text-3xl md:text-4xl font-black text-white ${isRtl ? 'font-amiri' : 'font-merriweather'}`}>{event.hero}</h4>
                      </div>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-10 md:p-14 space-y-12">
                    {/* Story Points */}
                    <div className="space-y-6">
                      <div className="flex items-center gap-3 text-slate-400">
                        <ScrollText className="w-5 h-5 text-teal-500/60" />
                        <span className="text-xs font-black uppercase tracking-widest">{t.calendar.story}</span>
                      </div>
                      <ul className="space-y-4">
                        {event.story.map((point: string, idx: number) => (
                          <li key={idx} className="flex items-start gap-4">
                            <CheckCircle className="mt-1 w-5 h-5 text-teal-500/40 shrink-0" />
                            <p className={`text-slate-300 text-lg md:text-xl leading-relaxed ${isRtl ? 'font-cairo' : 'font-inter'}`}>{point}</p>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 pt-8 border-t border-white/5">
                      {/* Source of Strength */}
                      <div className="space-y-4 p-8 bg-slate-950/40 rounded-[2.5rem] border border-teal-500/10">
                        <div className="flex items-center gap-3 text-amber-500/80">
                          <Zap className="w-5 h-5 fill-amber-500/20" />
                          <span className="text-[10px] font-black uppercase tracking-widest">{t.calendar.strength}</span>
                        </div>
                        <p className={`text-amber-100/90 text-lg font-bold leading-relaxed ${isRtl ? 'font-amiri' : 'font-merriweather'}`}>{event.strength}</p>
                      </div>

                      {/* Today's Practice */}
                      <div className="space-y-4 p-8 bg-teal-500/10 rounded-[2.5rem] border border-teal-500/20 shadow-xl shadow-teal-500/5">
                        <div className="flex items-center gap-3 text-teal-400">
                          <Target className="w-5 h-5" />
                          <span className="text-[10px] font-black uppercase tracking-widest">{t.calendar.practice}</span>
                        </div>
                        <p className={`text-white text-lg font-black leading-relaxed ${isRtl ? 'font-cairo' : 'font-inter'}`}>{event.practice}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="glass-panel rounded-[3.5rem] p-20 text-center opacity-20 border-white/5">
              <BookOpen className="w-20 h-20 mx-auto mb-6" />
              <p className="text-2xl font-serif">No sacred commemorations found for this date.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CopticCalendar;
