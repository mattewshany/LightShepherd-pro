
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import StarryBackground from './components/StarryBackground';
import BibleReader from './components/BibleReader';
import AICompanion from './components/AICompanion';
import SpiritualSearch from './components/SpiritualSearch';
import SpiritualPulse from './components/SpiritualPulse';
import Agpeya from './components/Agpeya';
import KidsHub from './components/KidsHub';
import PrayerCorner from './components/PrayerCorner';
import LiveVoice from './components/LiveVoice';
import Liturgics from './components/Liturgics';
import SpiritualAdvice from './components/SpiritualAdvice';
import CopticCalendar from './components/CopticCalendar';
import MannaVerse from './components/MannaVerse';
import RitesGlossary from './components/RitesGlossary';
import SmartInsight from './components/SmartInsight';
import SpiritualOnboarding from './components/SpiritualOnboarding';
import ProfileHub from './components/ProfileHub';
import { database } from './services/databaseService';
import { UserProfile, Language, Denomination } from './types';
import { Settings, Mail, Lock, ShieldCheck, BookOpen, MessageSquare, Church, Gamepad, Flame, Mic, Heart, Calendar, UserCircle, AlertCircle, Home, Search, GraduationCap, Activity } from 'lucide-react';
import { TRANSLATIONS } from './constants';

const App: React.FC = () => {
  const [profile, setProfile] = useState<UserProfile>(database.getProfile());
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showManna, setShowManna] = useState(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.dir = profile.language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.style.setProperty('--base-font-size', `${profile.settings.fontSize}px`);
    
    if (!profile.settings.darkMode) {
      document.body.classList.add('light-mode');
    } else {
      document.body.classList.remove('light-mode');
    }
  }, [profile.language, profile.settings.fontSize, profile.settings.darkMode]);

  const updateProfile = (updates: Partial<UserProfile>) => {
    const newProfile = { ...profile, ...updates };
    setProfile(newProfile);
    database.saveProfile(newProfile);
  };

  const playSuccessSound = () => {
    try { new Audio('https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3').play(); } catch(e) {}
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (loginPassword.length < 8) {
      setAuthError(TRANSLATIONS[profile.language].auth.passwordError);
      return;
    }
    if (loginEmail && loginPassword) {
      const p = database.login(loginEmail);
      setProfile(p);
      playSuccessSound();
    }
  };

  const handleGuestLogin = () => {
    const p = database.login('guest@lightshepherd.com');
    updateProfile({ name: profile.language === 'ar' ? 'ضيف مبارك' : 'Blessed Guest' });
    setProfile(p);
    playSuccessSound();
  };

  if (!profile.isAuthenticated) {
    const t = TRANSLATIONS[profile.language];
    return (
      <div className={`min-h-screen flex items-center justify-center p-6 bg-slate-950 ${profile.language === 'ar' ? 'font-cairo' : 'font-inter'}`} dir={profile.language === 'ar' ? 'rtl' : 'ltr'}>
        <StarryBackground />
        <div className="glass-panel w-full max-w-md p-10 md:p-12 rounded-[3.5rem] relative z-10 space-y-8 animate-slide-up divine-border-top">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-amber-500 rounded-full flex items-center justify-center mx-auto shadow-2xl divine-glow">
              <ShieldCheck className="w-8 h-8 text-slate-950" />
            </div>
            <h1 className="text-4xl font-black gold-gradient-text uppercase tracking-widest">{t.title}</h1>
            <p className="text-slate-400 text-[10px] font-black tracking-[0.4em] uppercase">{t.slogan}</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-3">
              <div className="relative">
                <Mail className={`absolute ${profile.language === 'ar' ? 'right-5' : 'left-5'} top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500`} />
                <input type="email" required placeholder={t.auth.email} value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} className="w-full bg-slate-900/50 border border-slate-700/50 rounded-2xl py-4 px-12 outline-none focus:ring-2 focus:ring-amber-500/30 transition-all font-medium text-sm" />
              </div>
              <div className="relative">
                <Lock className={`absolute ${profile.language === 'ar' ? 'right-5' : 'left-5'} top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500`} />
                <input type="password" required placeholder={t.auth.password} value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} className={`w-full bg-slate-900/50 border rounded-2xl py-4 px-12 outline-none transition-all font-medium text-sm ${authError ? 'border-red-500/50 focus:ring-red-500/30' : 'border-slate-700/50 focus:ring-amber-500/30'}`} />
              </div>
              {authError && <div className="flex items-center gap-2 text-red-400 text-xs font-bold animate-in fade-in slide-in-from-top-2 px-2"><AlertCircle className="w-3.5 h-3.5" /><span>{authError}</span></div>}
            </div>
            <button type="submit" className="w-full py-4 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 rounded-2xl font-black text-sm hover:from-amber-400 hover:to-amber-500 transition transform hover:scale-[1.02] active:scale-95 shadow-xl shadow-amber-500/20 uppercase tracking-widest">{t.auth.login}</button>
          </form>
          <div className="space-y-4">
            <div className="flex items-center gap-4 text-slate-600"><div className="h-[1px] flex-1 bg-slate-800" /><span className="text-[10px] uppercase font-black tracking-widest">{t.auth.or}</span><div className="h-[1px] flex-1 bg-slate-800" /></div>
            <button onClick={handleGuestLogin} className="w-full py-3.5 bg-slate-800/50 border border-slate-700/50 text-slate-300 rounded-2xl font-bold text-sm flex items-center justify-center gap-3 hover:bg-slate-800 transition transform hover:scale-[1.01] active:scale-95"><UserCircle className="w-5 h-5 text-amber-500/60" />{t.auth.guest}</button>
          </div>
        </div>
      </div>
    );
  }

  if (profile.isAuthenticated && !profile.onboarding?.completed) {
    return (
      <>
        <StarryBackground />
        <SpiritualOnboarding 
          language={profile.language} 
          onComplete={(data) => updateProfile({ onboarding: data })} 
        />
      </>
    );
  }

  const DashboardCard = ({ id, icon: Icon, label, color }: { id: string, icon: any, label: string, color: string }) => (
    <button onClick={() => setActiveTab(id)} className="group relative flex flex-col items-center justify-center p-10 rounded-[2rem] bg-slate-800/40 backdrop-blur-md border border-white/5 transition-all duration-500 hover:-translate-y-2 hover:bg-slate-800/60 hover:border-amber-500/50 animate-in fade-in slide-in-from-bottom-4 shadow-xl">
      <div className={`w-14 h-14 ${color} rounded-2xl flex items-center justify-center mb-6 shadow-2xl transition-transform duration-500 group-hover:scale-110`}><Icon className="w-7 h-7 text-white" /></div>
      <span className="font-black text-xs uppercase tracking-[0.2em] text-slate-300 group-hover:text-amber-400 transition-colors text-center">{label}</span>
      <div className="absolute inset-0 rounded-[2rem] border border-transparent group-hover:border-amber-500/20 transition-all" />
    </button>
  );

  return (
    <>
      <StarryBackground />
      <Layout activeTab={activeTab} setActiveTab={setActiveTab} language={profile.language} userName={profile.name}>
        {(() => {
          switch (activeTab) {
            case 'dashboard': return (
              <div className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
                <div className="text-center space-y-8 py-10">
                  <div className="relative inline-block">
                    <div className="absolute inset-0 bg-amber-500/20 blur-3xl rounded-full animate-pulse" />
                    <div className="relative w-24 h-24 bg-amber-500 rounded-full flex items-center justify-center mx-auto shadow-[0_0_50px_rgba(251,191,36,0.5)] transform hover:scale-110 transition-transform cursor-pointer"><span className="text-4xl">✝️</span></div>
                  </div>
                  <div className="space-y-3">
                    <h1 className="text-5xl md:text-6xl font-black font-serif gold-gradient-text tracking-widest uppercase">{TRANSLATIONS[profile.language].title}</h1>
                    <p className="text-blue-100/70 text-lg md:text-xl font-light tracking-[0.3em] uppercase">{profile.language === 'ar' ? 'مرحباً بك في بيتك الروحي' : 'Welcome to your spiritual home'}</p>
                  </div>
                </div>

                <SmartInsight language={profile.language} />

                <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-4">
                  <DashboardCard id="scripture" icon={BookOpen} label={TRANSLATIONS[profile.language].nav.scripture} color="bg-amber-600" />
                  <DashboardCard id="search" icon={Search} label={TRANSLATIONS[profile.language].nav.search} color="bg-sky-600" />
                  <DashboardCard id="pulse" icon={Activity} label={TRANSLATIONS[profile.language].nav.pulse} color="bg-blue-500" />
                  <DashboardCard id="companion" icon={MessageSquare} label={TRANSLATIONS[profile.language].nav.companion} color="bg-indigo-600" />
                  <DashboardCard id="teacher" icon={GraduationCap} label={TRANSLATIONS[profile.language].nav.teacher} color="bg-purple-600" />
                  <DashboardCard id="liturgics" icon={Church} label={TRANSLATIONS[profile.language].nav.liturgics} color="bg-emerald-600" />
                  <DashboardCard id="agpeya" icon={Heart} label={TRANSLATIONS[profile.language].nav.agpeya} color="bg-indigo-800" />
                  <DashboardCard id="kids" icon={Gamepad} label={TRANSLATIONS[profile.language].nav.kids} color="bg-orange-500" />
                  <DashboardCard id="prayer" icon={Flame} label={TRANSLATIONS[profile.language].nav.prayer} color="bg-yellow-600" />
                  <DashboardCard id="live" icon={Mic} label={TRANSLATIONS[profile.language].nav.live} color="bg-blue-600" />
                  <DashboardCard id="advice" icon={Heart} label={TRANSLATIONS[profile.language].nav.advice} color="bg-red-600" />
                  <DashboardCard id="calendar" icon={Calendar} label={TRANSLATIONS[profile.language].nav.calendar} color="bg-teal-600" />
                  <DashboardCard id="settings" icon={Settings} label={TRANSLATIONS[profile.language].nav.settings} color="bg-slate-600" />
                </div>
              </div>
            );
            case 'scripture': return <BibleReader language={profile.language} fontSize={profile.settings.fontSize} setFontSize={(s) => updateProfile({ settings: { ...profile.settings, fontSize: s } })} />;
            case 'search': return <SpiritualSearch language={profile.language} />;
            case 'pulse': return <SpiritualPulse language={profile.language} />;
            case 'companion': return <AICompanion language={profile.language} denomination={profile.denomination} />;
            case 'teacher': return <RitesGlossary language={profile.language} />;
            case 'agpeya': return <Agpeya language={profile.language} />;
            case 'kids': return <KidsHub language={profile.language} />;
            case 'prayer': return <PrayerCorner language={profile.language} />;
            case 'live': return <LiveVoice language={profile.language} />;
            case 'liturgics': return <Liturgics language={profile.language} />;
            case 'advice': return <SpiritualAdvice language={profile.language} />;
            case 'calendar': return <CopticCalendar language={profile.language} />;
            case 'settings': return <ProfileHub profile={profile} updateProfile={updateProfile} onLogout={() => { database.logout(); window.location.reload(); }} />;
            default: return null;
          }
        })()}
      </Layout>
    </>
  );
};

export default App;
