
import React, { useState, useRef } from 'react';
import { TRANSLATIONS } from '../constants';
import { Language } from '../types';
import { Sun, CloudSun, CloudMoon, Moon, Stars, Loader2, Heart, Cross, ArrowLeft, ArrowRight, Book } from 'lucide-react';
import { gemini } from '../services/geminiService';

const Agpeya: React.FC<{ language: Language }> = ({ language }) => {
  const t = TRANSLATIONS[language];
  const isRtl = language === 'ar';
  const [selectedHour, setSelectedHour] = useState<any | null>(null);
  const [prayerContent, setPrayerContent] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  const hours = [
    { id: 'prime', label: t.agpeya.hours.prime, icon: Sun, color: 'text-amber-400' },
    { id: 'terce', label: t.agpeya.hours.terce, icon: CloudSun, color: 'text-orange-400' },
    { id: 'sext', label: t.agpeya.hours.sext, icon: Sun, color: 'text-yellow-500' },
    { id: 'none', label: t.agpeya.hours.none, icon: CloudSun, color: 'text-amber-600' },
    { id: 'vespers', label: t.agpeya.hours.vespers, icon: CloudMoon, color: 'text-indigo-400' },
    { id: 'compline', label: t.agpeya.hours.compline, icon: Moon, color: 'text-blue-600' },
    { id: 'midnight', label: t.agpeya.hours.midnight, icon: Stars, color: 'text-purple-400' }
  ];

  const handleSelectHour = async (hour: any) => {
    setSelectedHour(hour);
    setLoading(true);
    setPrayerContent(null);
    try {
      const result = await gemini.fetchAgpeyaFullText(hour.label, language);
      setPrayerContent(result);
      // Scroll to top of content after loading
      contentRef.current?.scrollIntoView({ behavior: 'smooth' });
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    setSelectedHour(null);
    setPrayerContent(null);
  };

  return (
    <div className="space-y-12 max-w-5xl mx-auto animate-in fade-in duration-700">
      {!selectedHour ? (
        <>
          <header className="text-center space-y-4">
            <div className="w-20 h-20 bg-indigo-600/10 rounded-full flex items-center justify-center mx-auto border border-indigo-600/20 shadow-[0_0_30px_rgba(79,70,229,0.2)] animate-pulse">
              <Cross className="w-10 h-10 text-indigo-500" />
            </div>
            <h2 className="text-4xl font-black font-serif gold-gradient-text uppercase tracking-widest">
              {t.agpeya.title}
            </h2>
            <p className="text-slate-400 text-lg italic">{t.agpeya.instruction}</p>
          </header>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4">
            {hours.map((hour) => (
              <button
                key={hour.id}
                onClick={() => handleSelectHour(hour)}
                className="p-6 rounded-[2rem] glass-panel border-2 border-slate-800 hover:border-indigo-500/50 transition-all flex flex-col items-center gap-4 group hover:-translate-y-2 hover:bg-indigo-500/5 shadow-xl"
              >
                <hour.icon className={`w-10 h-10 ${hour.color} transition-transform group-hover:scale-125 duration-500`} />
                <span className="font-bold text-[10px] uppercase tracking-widest text-center leading-tight text-slate-400 group-hover:text-indigo-300">{hour.label}</span>
              </button>
            ))}
          </div>
        </>
      ) : (
        <div ref={contentRef} className="space-y-8 animate-in slide-in-from-bottom-8 duration-700">
          <header className="flex items-center justify-between">
            <button 
              onClick={handleBack}
              className="flex items-center gap-3 px-6 py-3 bg-slate-800/40 rounded-2xl hover:bg-slate-800 transition border border-white/5 text-slate-400 font-black text-xs uppercase tracking-widest"
            >
              {isRtl ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
              {isRtl ? 'الرجوع للسواعي' : 'Back to Hours'}
            </button>
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 ${selectedHour.color}`}>
                <selectedHour.icon className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-black text-white uppercase tracking-widest">{selectedHour.label}</h3>
            </div>
          </header>

          <div className="glass-panel rounded-[3.5rem] p-10 md:p-20 shadow-2xl relative overflow-hidden group min-h-[600px]">
            {/* Divine Paper Effect */}
            <div className="absolute inset-0 bg-[#f8f5f0] opacity-[0.03] pointer-events-none" />
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')] opacity-10 pointer-events-none" />
            
            {loading ? (
              <div className="flex flex-col items-center justify-center h-[400px] gap-6">
                <Loader2 className="w-16 h-16 text-indigo-500 animate-spin" />
                <p className="text-slate-500 font-black uppercase tracking-[0.4em] text-xs animate-pulse">
                  {t.agpeya.loading}
                </p>
              </div>
            ) : prayerContent ? (
              <div className="relative z-10 animate-in fade-in duration-1000">
                <div 
                  className={`leading-[2.2] text-slate-200 text-justify ${isRtl ? 'font-amiri text-2xl' : 'font-merriweather text-xl'}`}
                  dangerouslySetInnerHTML={{ 
                    __html: prayerContent
                      .replace(/\n\n/g, '<br/><br/>')
                      .replace(/\*\*(.*?)\*\*/g, '<strong class="text-indigo-400 drop-shadow-[0_0_8px_rgba(129,140,248,0.4)] block text-center my-6 uppercase tracking-widest">$1</strong>')
                      .replace(/(\d+\.)/g, '<span class="text-amber-500 font-black mr-2">[$1]</span>')
                  }}
                />
                
                <div className="mt-20 pt-10 border-t border-indigo-500/10 flex flex-col items-center gap-6">
                  <Book className="w-12 h-12 text-indigo-500/30" />
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.6em] text-center">End of {selectedHour.label} Prayer</p>
                  <button 
                    onClick={handleBack}
                    className="px-12 py-5 bg-gradient-to-r from-indigo-500 to-indigo-600 text-slate-950 rounded-[1.5rem] font-black hover:from-indigo-400 hover:to-indigo-500 transition transform hover:scale-105 active:scale-95 shadow-xl shadow-indigo-500/20 uppercase tracking-[0.2em] text-sm"
                  >
                    {isRtl ? 'آمين' : 'Amen'}
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-[400px] opacity-20">
                <Book className="w-20 h-20 mb-6" />
                <p className="text-xl italic">The sacred text is unavailable at this moment.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Agpeya;
