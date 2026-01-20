
import React from 'react';
import { 
  BookOpen, 
  MessageCircle, 
  Gamepad2, 
  Flame, 
  Mic2, 
  Settings,
  ShieldCheck,
  Church,
  Heart,
  Calendar,
  Menu,
  Home,
  User as UserIcon,
  Search,
  GraduationCap,
  Activity
} from 'lucide-react';
import { TRANSLATIONS } from '../constants';
import { Language } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  language: Language;
  userName?: string;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab, language, userName }) => {
  const t = TRANSLATIONS[language];
  const isRtl = language === 'ar';

  const navItems = [
    { id: 'scripture', icon: BookOpen, label: t.nav.scripture },
    { id: 'search', icon: Search, label: t.nav.search },
    { id: 'pulse', icon: Activity, label: t.nav.pulse },
    { id: 'companion', icon: MessageCircle, label: t.nav.companion },
    { id: 'teacher', icon: GraduationCap, label: t.nav.teacher },
    { id: 'agpeya', icon: Heart, label: t.nav.agpeya },
    { id: 'liturgics', icon: Church, label: t.nav.liturgics },
    { id: 'kids', icon: Gamepad2, label: t.nav.kids },
    { id: 'prayer', icon: Flame, label: t.nav.prayer },
    { id: 'live', icon: Mic2, label: t.nav.live },
    { id: 'advice', icon: Heart, label: t.nav.advice },
    { id: 'calendar', icon: Calendar, label: t.nav.calendar },
    { id: 'settings', icon: Settings, label: t.nav.settings }
  ];

  return (
    <div className={`min-h-screen flex flex-col md:flex-row text-slate-100 ${isRtl ? 'font-cairo' : 'font-inter'}`} dir={isRtl ? 'rtl' : 'ltr'}>
      <header className="fixed top-0 left-0 right-0 h-16 bg-slate-900/40 backdrop-blur-md border-b border-white/5 z-[60] flex items-center justify-between px-6 md:px-12">
        <div className="flex items-center gap-4">
          {activeTab !== 'dashboard' && (
            <button onClick={() => setActiveTab('dashboard')} className="p-2 hover:bg-slate-800/50 rounded-full transition-colors text-amber-500"><Home className="w-5 h-5" /></button>
          )}
          <div className="flex items-center gap-2"><span className="text-xl">✝️</span><span className="font-serif font-bold gold-gradient-text uppercase tracking-widest hidden sm:inline">{t.title}</span></div>
        </div>
        <div className="flex items-center gap-4">
           {userName ? (
             <button onClick={() => setActiveTab('settings')} className="flex items-center gap-3 bg-slate-800/40 hover:bg-slate-800/60 transition px-4 py-1.5 rounded-full border border-white/10 group">
               <span className="text-xs font-bold text-slate-300 group-hover:text-amber-400 transition-colors">{userName}</span>
               <div className="w-8 h-8 rounded-full border-2 border-amber-500/50 flex items-center justify-center bg-slate-900 shadow-[0_0_10px_rgba(245,158,11,0.3)]"><UserIcon className="w-4 h-4 text-amber-500" /></div>
             </button>
           ) : (
             <button className="px-6 py-1.5 bg-amber-500/10 border border-amber-500/50 text-amber-400 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-amber-500/20 transition">Log In</button>
           )}
           <Menu className="md:hidden w-6 h-6 text-amber-500" />
        </div>
      </header>
      <nav className="hidden md:flex w-20 lg:w-64 glass-panel border-x border-slate-700/30 flex-col z-50 fixed left-0 top-16 bottom-0 transition-all duration-300">
        <div className="flex flex-col flex-1 overflow-y-auto px-2 lg:px-4 gap-2 py-6 scrollbar-hide">
          {navItems.map((item) => (
            <button key={item.id} onClick={() => setActiveTab(item.id)} className={`flex items-center gap-4 p-3.5 rounded-2xl transition-all duration-300 group shrink-0 ${activeTab === item.id ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20 shadow-[0_0_15px_rgba(245,158,11,0.1)]' : 'hover:bg-slate-800/40 text-slate-500 hover:text-slate-300'}`}>
              <item.icon className={`w-5 h-5 shrink-0 group-hover:scale-110 transition-transform ${activeTab === item.id ? 'text-amber-400' : ''}`} />
              <span className="hidden lg:block font-bold text-sm whitespace-nowrap tracking-wide">{item.label}</span>
            </button>
          ))}
        </div>
        <div className="hidden lg:block p-8 mt-auto border-t border-slate-700/20"><p className="text-[10px] text-slate-600 italic text-center leading-relaxed">{t.disclaimer}</p></div>
      </nav>
      <main className="flex-1 overflow-y-auto relative z-10 w-full min-h-screen pt-20 md:pl-20 lg:pl-64">
        <div className="animate-in fade-in slide-in-from-bottom-8 duration-700 max-w-[1280px] mx-auto p-6 md:p-12 lg:p-16">{children}</div>
      </main>
    </div>
  );
};

export default Layout;
