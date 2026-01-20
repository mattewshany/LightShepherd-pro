
import React, { useState } from 'react';
import { TRANSLATIONS } from '../constants';
import { Language } from '../types';
import { Flame, Star } from 'lucide-react';
import { database } from '../services/databaseService';

interface Candle {
  id: number;
  x: number;
  y: number;
  intention: string;
}

const PrayerCorner: React.FC<{ language: Language }> = ({ language }) => {
  const t = TRANSLATIONS[language];
  const isRtl = language === 'ar';
  const [candles, setCandles] = useState<Candle[]>([]);
  const [intention, setIntention] = useState('');
  const [stats, setStats] = useState(database.getProfile().stats);

  const lightCandle = () => {
    const newCandle = {
      id: Date.now(),
      x: 10 + Math.random() * 80,
      y: 40 + Math.random() * 40,
      intention: intention || (isRtl ? "صلاة قلبية" : "A heart's prayer")
    };
    setCandles(prev => [...prev, newCandle]);
    setIntention('');
    const newStats = database.updateStats({ candlesLit: stats.candlesLit + 1 }).stats;
    setStats(newStats);
  };

  return (
    <div className="space-y-8">
      <header className="text-center max-w-2xl mx-auto space-y-4">
        <h2 className="text-4xl font-bold text-amber-500 flex items-center justify-center gap-3">
          <Flame className="w-10 h-10 animate-pulse" />
          {t.prayer.title}
        </h2>
        <p className="text-slate-400">{t.prayer.candleText}</p>
        <div className="flex items-center justify-center gap-2 bg-amber-500/10 w-fit mx-auto px-4 py-2 rounded-full border border-amber-500/20">
          <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
          <span className="text-sm font-bold text-amber-500">{t.prayer.totalLit}: {stats.candlesLit}</span>
        </div>
      </header>

      <div className="relative glass-panel rounded-3xl h-[450px] w-full overflow-hidden shadow-inner border-slate-700/30">
        {/* Divine Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-amber-950/20 opacity-50" />
        
        {/* Render Candles */}
        {candles.map((c) => (
          <div 
            key={c.id} 
            className="absolute transition-all duration-1000 animate-in zoom-in group"
            style={{ left: `${c.x}%`, top: `${c.y}%` }}
          >
            <div className="relative">
              {/* The Flame */}
              <div className="candle-flame absolute -top-10 left-1/2 -translate-x-1/2 w-4 h-8 bg-gradient-to-t from-orange-500 via-amber-400 to-yellow-200 rounded-full blur-[2px] shadow-[0_0_20px_rgba(245,158,11,0.8)]" />
              {/* The Wax */}
              <div className="w-4 h-16 bg-gradient-to-b from-slate-100 to-slate-300 rounded-sm shadow-lg" />
            </div>
            {/* Tooltip */}
            <div className="absolute -top-16 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition px-3 py-1 bg-slate-800 rounded text-[10px] whitespace-nowrap z-50 pointer-events-none">
              {c.intention}
            </div>
          </div>
        ))}

        {/* The Stand (Bottom) */}
        <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-slate-900 to-slate-800/50 border-t border-slate-700/50 flex items-center justify-center">
          <div className="text-[10px] text-slate-500 uppercase tracking-[0.2em]">Holy Prayer Altar</div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto p-6 glass-panel rounded-2xl">
        <input 
          type="text"
          value={intention}
          onChange={(e) => setIntention(e.target.value)}
          placeholder={isRtl ? "أدخل طلب صلاتك..." : "Enter your prayer intention..."}
          className="flex-1 bg-slate-950 border border-slate-700/50 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-amber-500/50 transition text-sm"
        />
        <button 
          onClick={lightCandle}
          className="bg-amber-500 text-slate-950 px-8 py-3 rounded-xl font-bold hover:bg-amber-400 transition transform hover:scale-105 active:scale-95 shadow-lg shadow-amber-500/30 flex items-center justify-center gap-2"
        >
          <Flame className="w-5 h-5" />
          {t.prayer.lightBtn}
        </button>
      </div>
    </div>
  );
};

export default PrayerCorner;
