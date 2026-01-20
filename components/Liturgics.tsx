
import React, { useState } from 'react';
import { TRANSLATIONS } from '../constants';
import { Language } from '../types';
import { Cross, Sun, Moon, Loader2 } from 'lucide-react';
import { gemini } from '../services/geminiService';

const Liturgics: React.FC<{ language: Language }> = ({ language }) => {
  const t = TRANSLATIONS[language];
  const isRtl = language === 'ar';
  const [selected, setSelected] = useState<string | null>(null);
  const [content, setContent] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchText = async (name: string) => {
    setSelected(name);
    setLoading(true);
    try {
      const text = await gemini.fetchLiturgy(name, language);
      setContent(text);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const menu = [
    { name: t.liturgy.menu[0], icon: Cross, color: 'text-amber-500' },
    { name: t.liturgy.menu[1], icon: Cross, color: 'text-amber-500' },
    { name: t.liturgy.menu[2], icon: Moon, color: 'text-blue-400' }
  ];

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <header className="text-center space-y-2">
        <h2 className="text-4xl font-bold text-amber-500">{t.liturgy.title}</h2>
        <p className="text-slate-500 italic">{t.liturgy.instruction}</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {menu.map((item) => (
          <button 
            key={item.name}
            onClick={() => fetchText(item.name)}
            className={`p-6 rounded-3xl glass-panel border-2 transition-all flex flex-col items-center gap-4 group ${selected === item.name ? 'border-amber-500 bg-amber-500/10' : 'border-slate-800 hover:border-slate-700'}`}
          >
            <item.icon className={`w-10 h-10 ${item.color} group-hover:scale-110 transition-transform`} />
            <span className="font-bold text-lg">{item.name}</span>
          </button>
        ))}
      </div>

      <div className={`glass-panel rounded-[2rem] p-10 min-h-[400px] shadow-2xl relative ${isRtl ? 'font-amiri' : 'font-merriweather'}`}>
        {loading ? (
          <div className="flex flex-col items-center justify-center h-64 gap-4">
            <Loader2 className="w-10 h-10 text-amber-500 animate-spin" />
            <p className="text-slate-500 uppercase tracking-widest text-xs">Divine Transcription...</p>
          </div>
        ) : content ? (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
             <div className="whitespace-pre-wrap leading-loose text-slate-200 text-xl text-center">
               {content}
             </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-64 opacity-20">
            <Cross className="w-20 h-20 mb-4" />
            <p>Select a Liturgy to begin</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Liturgics;
