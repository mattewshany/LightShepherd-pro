
import React, { useState } from 'react';
import { TRANSLATIONS } from '../constants';
import { Language } from '../types';
import { TrendingUp, Users, ShieldCheck, Cpu, Globe, Target, BarChart3, Rocket, Zap, Award, Sparkles } from 'lucide-react';
import Fireworks from './Fireworks';

const InvestorVision: React.FC<{ language: Language }> = ({ language }) => {
  const t = TRANSLATIONS[language];
  const isRtl = language === 'ar';
  const [showCelebration, setShowCelebration] = useState(false);

  const stats = [
    { label: t.vision.market, value: `2.4 ${t.vision.numbers.b}`, icon: Globe, color: 'text-blue-500', detail: 'Global Faithful' },
    { label: t.vision.users, value: `500 ${t.vision.numbers.m}+`, icon: Users, color: 'text-emerald-500', detail: 'Addressable Market' },
    { label: t.vision.opportunity, value: t.vision.numbers.percentage, icon: TrendingUp, color: 'text-amber-500', detail: 'YoY Sector Growth' },
    { label: 'Valuation Cap', value: '$15M+', icon: BarChart3, color: 'text-purple-500', detail: 'Projected Valuation' }
  ];

  const handleCelebrate = () => {
    setShowCelebration(true);
    // إخفاء الألعاب النارية بعد 10 ثوانٍ تلقائياً
    setTimeout(() => setShowCelebration(false), 10000);
  };

  return (
    <div className="space-y-16 animate-in fade-in duration-1000 max-w-7xl mx-auto pb-20 relative">
      <Fireworks active={showCelebration} />

      <header className="text-center space-y-8 relative py-10">
        <div className="absolute inset-0 bg-amber-500/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="inline-block p-5 bg-amber-500/10 rounded-full border border-amber-500/20 mb-4 animate-bounce shadow-[0_0_40px_rgba(245,158,11,0.2)]">
          <Rocket className="w-12 h-12 text-amber-500" />
        </div>
        <h2 className="text-6xl md:text-8xl font-black gold-gradient-text uppercase tracking-[0.3em] leading-tight">
          {t.vision.title}
        </h2>
        <div className="flex items-center justify-center gap-4">
            <div className="h-[1px] w-12 bg-amber-500/30" />
            <p className="text-slate-400 text-2xl font-light tracking-[0.4em] uppercase italic">
                {t.vision.subtitle}
            </p>
            <div className="h-[1px] w-12 bg-amber-500/30" />
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((s, i) => (
          <div key={i} className="glass-panel p-12 rounded-[4rem] border-white/5 hover:border-amber-500/30 transition-all group text-center space-y-6 relative overflow-hidden">
            <div className="absolute -right-6 -top-6 opacity-5 group-hover:scale-110 transition-transform">
                <s.icon className="w-32 h-32" />
            </div>
            <s.icon className={`w-12 h-12 mx-auto ${s.color} group-hover:scale-125 transition-transform duration-500`} />
            <div className="space-y-2">
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{s.label}</p>
                <p className="text-4xl font-black text-white">{s.value}</p>
                <p className="text-[10px] text-amber-500/60 font-bold uppercase">{s.detail}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="glass-panel p-12 rounded-[4rem] space-y-8 border-blue-500/10 hover:border-blue-500/30 transition-all lg:col-span-1">
          <div className="flex items-center gap-4">
             <div className="p-4 bg-blue-500/10 rounded-3xl shadow-xl"><Cpu className="w-10 h-10 text-blue-500" /></div>
             <h3 className="text-3xl font-black text-blue-400 leading-tight">{t.vision.tech}</h3>
          </div>
          <p className="text-slate-300 text-xl leading-relaxed italic border-l-4 border-blue-500/20 pl-6">
            {isRtl 
              ? "نحن الوحيدون الذين نمتلك محركاً يعمل 100% بدون إنترنت، مما يوفر تكاليف الاستضافة بنسبة 90% ويضمن السيادة التقنية المطلقة."
              : "We are the only platform with a 100% offline-first AI engine, reducing cloud costs by 90% and ensuring absolute technical sovereignty."}
          </p>
          <div className="flex items-center gap-2 text-blue-500 font-black text-xs uppercase tracking-widest">
            <Zap className="w-4 h-4" /> Edge-AI Sovereignty
          </div>
        </div>

        <div className="glass-panel p-12 rounded-[4rem] space-y-8 border-emerald-500/10 hover:border-emerald-500/30 transition-all lg:col-span-2">
          <div className="flex items-center gap-4">
             <div className="p-4 bg-emerald-500/10 rounded-3xl shadow-xl"><ShieldCheck className="w-10 h-10 text-emerald-500" /></div>
             <h3 className="text-3xl font-black text-emerald-400 leading-tight">{t.vision.privacy}</h3>
          </div>
          <p className="text-slate-200 text-2xl leading-relaxed font-serif italic">
            {isRtl 
              ? "الخصوصية هي ميزتنا التنافسية الكبرى. في عصر انتهاك البيانات، نعد المستخدمين بأن أسرارهم الروحية لا تغادر أجهزتهم أبداً."
              : "Privacy is our primary moat. In an era of data breaches, we guarantee that spiritual secrets never leave the user's device."}
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-900/50 p-4 rounded-2xl flex items-center gap-3">
                <Award className="w-5 h-5 text-emerald-500" />
                <span className="text-[10px] font-black uppercase text-slate-400">SOC2 Prepared</span>
            </div>
             <div className="bg-slate-900/50 p-4 rounded-2xl flex items-center gap-3">
                <Target className="w-5 h-5 text-emerald-500" />
                <span className="text-[10px] font-black uppercase text-slate-400">Zero-Cloud Footprint</span>
            </div>
          </div>
        </div>
      </div>

      <div className="glass-panel rounded-[6rem] p-20 text-center space-y-12 relative overflow-hidden group border-amber-500/20 shadow-[0_0_100px_rgba(245,158,11,0.1)]">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-500/5 to-transparent pointer-events-none" />
        <div className="space-y-4">
            <h3 className="text-4xl font-black text-amber-500 uppercase tracking-[0.4em]">{t.vision.opportunity}</h3>
            <p className="text-slate-500 text-xs font-black tracking-[0.5em] uppercase">Join the Faith-Tech Revolution</p>
        </div>
        <p className="text-2xl md:text-4xl text-slate-200 leading-relaxed max-w-5xl mx-auto font-serif italic">
          {isRtl 
            ? "نحن لا نبني مجرد تطبيق؛ نحن نؤسس للبنية التحتية الرقمية للإيمان في القرن الحادي والعشرين. انضم إلينا في رحلة المليار مستخدم."
            : "We aren't just building an app; we are establishing the digital infrastructure for faith in the 21st century. Join us on the journey to a billion souls."}
        </p>
        <button 
          onClick={handleCelebrate}
          className="px-16 py-7 bg-amber-500 text-slate-950 rounded-[2.5rem] font-black uppercase tracking-[0.4em] text-lg hover:bg-amber-400 transition transform hover:scale-110 shadow-[0_25px_60px_rgba(245,158,11,0.4)] flex items-center gap-4 mx-auto group"
        >
           <Sparkles className="w-6 h-6 fill-slate-950 group-hover:rotate-12 transition-transform" />
           {isRtl ? 'تواصل مع المؤسسين' : 'Connect with Founders'}
        </button>
      </div>
      
      <footer className="text-center opacity-30">
        <p className="text-[10px] font-black tracking-[1em] uppercase">LightShepherd Pro Series • Investor Proprietary Content</p>
      </footer>
    </div>
  );
};

export default InvestorVision;
