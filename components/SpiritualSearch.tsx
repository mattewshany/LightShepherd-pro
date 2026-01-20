
import React, { useState } from 'react';
import { TRANSLATIONS } from '../constants';
import { Language } from '../types';
import { Search, Loader2, BookOpen, Quote, Sparkles, Heart } from 'lucide-react';
import { gemini } from '../services/geminiService';
import { database } from '../services/databaseService';

const SpiritualSearch: React.FC<{ language: Language }> = ({ language }) => {
  const t = TRANSLATIONS[language];
  const isRtl = language === 'ar';
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<{verse: string, reference: string, explanation: string}[]>([]);

  const handleSearch = async () => {
    if (!query.trim() || loading) return;
    setLoading(true);
    setResults([]);
    try {
      const data = await gemini.spiritualSearch(query, language);
      setResults(data);
      // Track Behavior
      database.addToHistory(`Spiritual Search: ${query}`);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-12 max-w-4xl mx-auto animate-in fade-in duration-700">
      <header className="text-center space-y-4">
        <div className="w-20 h-20 bg-amber-500/10 rounded-full flex items-center justify-center mx-auto border border-amber-500/20 shadow-2xl divine-glow">
          <Search className="w-10 h-10 text-amber-500" />
        </div>
        <h2 className="text-4xl font-black font-serif gold-gradient-text uppercase tracking-widest">
          {t.spiritualSearch.title}
        </h2>
        <p className="text-slate-400 text-lg italic max-w-lg mx-auto">
          {t.spiritualSearch.instruction}
        </p>
      </header>

      <div className="relative max-w-2xl mx-auto">
        <input 
          type="text" 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          placeholder={t.spiritualSearch.placeholder}
          className="w-full bg-slate-900/80 border-2 border-slate-700/50 rounded-[2.5rem] px-10 py-6 pr-24 focus:ring-8 focus:ring-amber-500/10 focus:border-amber-500/50 outline-none transition-all placeholder:text-slate-600 text-xl font-medium shadow-2xl"
        />
        <button 
          onClick={handleSearch}
          disabled={loading || !query.trim()}
          className="absolute right-4 top-4 bottom-4 px-6 bg-amber-500 text-slate-950 rounded-2xl font-black hover:bg-amber-400 transition-all transform hover:scale-105 active:scale-95 disabled:opacity-50 shadow-xl shadow-amber-500/20"
        >
          {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <Sparkles className="w-6 h-6" />}
        </button>
      </div>

      <div className="space-y-8">
        {loading && (
          <div className="flex flex-col items-center justify-center py-20 space-y-4">
            <Loader2 className="w-12 h-12 text-amber-500 animate-spin" />
            <p className="text-slate-500 font-black uppercase tracking-[0.3em] text-sm">{t.spiritualSearch.loading}</p>
          </div>
        )}

        {results.map((item, i) => (
          <div 
            key={i} 
            className="glass-panel rounded-[3rem] p-10 md:p-14 border-amber-500/10 hover:border-amber-500/30 transition-all duration-500 animate-in slide-in-from-bottom-6 group relative overflow-hidden"
            style={{ animationDelay: `${i * 0.15}s` }}
          >
            {/* Visual Flair */}
            <div className="absolute top-0 right-0 p-10 opacity-[0.03] group-hover:opacity-[0.07] transition-opacity">
               <BookOpen className="w-48 h-48" />
            </div>

            <div className="relative z-10 space-y-8">
              <div className="flex items-start gap-6">
                <div className="p-3 bg-amber-500/10 rounded-2xl border border-amber-500/20">
                  <Quote className={`w-8 h-8 text-amber-500 ${isRtl ? 'rotate-180' : ''}`} />
                </div>
                <div className="space-y-4 flex-1">
                  <p className={`text-2xl md:text-3xl font-bold leading-relaxed text-slate-100 ${isRtl ? 'font-amiri' : 'font-merriweather'}`}>
                    {item.verse}
                  </p>
                  <p className="text-amber-500 font-black tracking-[0.3em] uppercase text-sm border-l-2 border-amber-500/30 pl-4">
                    — {item.reference}
                  </p>
                </div>
              </div>

              <div className="pt-8 border-t border-slate-700/30 flex items-start gap-4">
                <Heart className="w-5 h-5 text-red-500/60 mt-1 shrink-0" />
                <p className="text-slate-400 italic text-lg leading-relaxed">
                  {item.explanation}
                </p>
              </div>
            </div>
          </div>
        ))}

        {!loading && results.length === 0 && query && (
          <div className="text-center py-20 opacity-20">
            <BookOpen className="w-20 h-20 mx-auto mb-4" />
            <p className="text-xl font-serif">Enter a state above to seek divine words...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SpiritualSearch;
