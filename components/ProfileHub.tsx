
import React, { useState } from 'react';
import { TRANSLATIONS } from '../constants';
import { UserProfile, Language, Denomination } from '../types';
import { 
  Heart, Settings as SettingsIcon, 
  CheckCircle, Type, Bell, 
  Moon, Save, Loader2, Sun
} from 'lucide-react';
import { gemini } from '../services/geminiService';

interface ProfileHubProps {
  profile: UserProfile;
  updateProfile: (updates: Partial<UserProfile>) => void;
  onLogout: () => void;
}

const ProfileHub: React.FC<ProfileHubProps> = ({ profile, updateProfile, onLogout }) => {
  const t = TRANSLATIONS[profile.language];
  const isRtl = profile.language === 'ar';
  const [loading, setLoading] = useState(false);
  const [activeSection, setActiveSection] = useState<'spirit' | 'system'>('spirit');
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleSave = async (naturalRequest?: string) => {
    setLoading(true);
    setSuccessMsg(null);
    try {
      if (naturalRequest) {
        const result = await gemini.processProfileUpdate(naturalRequest, profile);
        const updates: any = {};
        if (result.preferences) {
          updates.settings = { 
            ...profile.settings,
            notificationFrequency: result.preferences.notification_frequency || profile.settings.notificationFrequency,
            fontSize: parseInt(result.preferences.font_size) || profile.settings.fontSize
          };
        }
        updateProfile(updates);
      }
      setSuccessMsg(t.profile.success);
      setTimeout(() => setSuccessMsg(null), 3000);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const SectionButton = ({ id, icon: Icon, label }: { id: any, icon: any, label: string }) => (
    <button 
      onClick={() => setActiveSection(id)}
      className={`flex-1 flex items-center justify-center gap-4 p-5 rounded-3xl transition-all border-2 ${activeSection === id ? 'border-amber-500 bg-amber-500/10 text-amber-500 shadow-xl' : 'border-slate-800 text-slate-500 hover:bg-slate-800/40'}`}
    >
      <Icon className="w-6 h-6" />
      <span className="font-black text-xs uppercase tracking-widest">{label}</span>
    </button>
  );

  return (
    <div className="max-w-4xl mx-auto space-y-10 animate-in fade-in duration-700">
      <header className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-6">
           <div className="w-20 h-20 rounded-[2rem] border-4 border-amber-500/30 overflow-hidden shadow-2xl">
              <img src={profile.avatar} alt="Avatar" className="w-full h-full object-cover" />
           </div>
           <div>
              <div className="flex items-center gap-3">
                <h2 className="text-3xl font-black text-white">{profile.name}</h2>
                {profile.security.isVerified && <CheckCircle className="w-5 h-5 text-blue-500" />}
              </div>
              <p className="text-slate-500 font-bold tracking-widest uppercase text-[10px] mt-1">{profile.email || 'Blessed Seeker'}</p>
           </div>
        </div>
        <button onClick={onLogout} className="px-8 py-3 bg-red-500/10 border border-red-500/30 text-red-500 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-red-500/20 transition">Log Out</button>
      </header>

      {successMsg && (
        <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-2xl flex items-center gap-3 animate-in slide-in-from-top-4">
          <CheckCircle className="w-5 h-5" />
          <span className="font-bold text-sm">{successMsg}</span>
        </div>
      )}

      <div className="flex gap-4">
        <SectionButton id="spirit" icon={Heart} label={t.profile.spirit} />
        <SectionButton id="system" icon={SettingsIcon} label={t.profile.system} />
      </div>

      <div className="glass-panel rounded-[3.5rem] p-10 md:p-14 border-slate-700/50 shadow-2xl relative overflow-hidden">
        {activeSection === 'spirit' && (
          <div className="space-y-10 animate-in slide-in-from-bottom-4">
             <div className="space-y-6">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{t.settings.lang}</label>
                <div className="grid grid-cols-2 gap-4">
                   {['en', 'ar'].map(l => (
                     <button key={l} onClick={() => updateProfile({ language: l as Language })} className={`p-6 rounded-3xl border-2 transition-all font-black text-xl ${profile.language === l ? 'border-amber-500 bg-amber-500/10 text-amber-400 shadow-lg' : 'border-slate-800 text-slate-500 hover:bg-slate-800'}`}>{l === 'en' ? 'English' : 'العربية'}</button>
                   ))}
                </div>
             </div>
             <div className="space-y-6">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{t.settings.denom}</label>
                <div className="grid grid-cols-3 gap-3">
                   {['Coptic', 'Catholic', 'Protestant'].map(d => (
                     <button key={d} onClick={() => updateProfile({ denomination: d as Denomination })} className={`p-4 rounded-2xl border-2 transition-all text-[10px] font-black uppercase tracking-widest ${profile.denomination === d ? 'border-amber-500 bg-amber-500/10 text-amber-400' : 'border-slate-800 text-slate-500 hover:bg-slate-800'}`}>{d}</button>
                   ))}
                </div>
             </div>
             <div className="pt-6 border-t border-slate-800">
                <button 
                  onClick={() => updateProfile({ onboarding: undefined })}
                  className="px-6 py-2 border border-amber-500/20 text-amber-500/60 rounded-full text-[10px] font-black uppercase tracking-widest hover:text-amber-500 hover:border-amber-500 transition-colors"
                >
                  Reset Spiritual Goal
                </button>
             </div>
          </div>
        )}

        {activeSection === 'system' && (
          <div className="space-y-10 animate-in slide-in-from-bottom-4">
             <div className="grid md:grid-cols-2 gap-10">
                <div className="space-y-6">
                   <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                         <Type className="w-5 h-5 text-slate-500" />
                         <span className="text-sm font-bold text-slate-300">{t.settings.fontSize}</span>
                      </div>
                      <span className="text-amber-500 font-black">{profile.settings.fontSize}px</span>
                   </div>
                   <input 
                     type="range" min="14" max="32" 
                     value={profile.settings.fontSize}
                     onChange={(e) => updateProfile({ settings: { ...profile.settings, fontSize: parseInt(e.target.value) }})}
                     className="w-full accent-amber-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
                   />
                </div>
                <div className="space-y-6">
                   <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                         <Bell className="w-5 h-5 text-slate-500" />
                         <span className="text-sm font-bold text-slate-300">{t.profile.notifications}</span>
                      </div>
                   </div>
                   <div className="flex gap-2">
                      {['low', 'medium', 'high'].map(f => (
                        <button key={f} onClick={() => updateProfile({ settings: { ...profile.settings, notificationFrequency: f as any }})} className={`flex-1 py-3 rounded-xl border-2 font-black text-[10px] uppercase tracking-widest transition-all ${profile.settings.notificationFrequency === f ? 'border-amber-500 text-amber-500 bg-amber-500/10' : 'border-slate-800 text-slate-600'}`}>{f}</button>
                      ))}
                   </div>
                </div>
             </div>

             <div className="flex items-center justify-between p-6 bg-slate-900/50 rounded-3xl border border-white/5">
                <div className="flex items-center gap-4">
                   {profile.settings.darkMode ? <Moon className="w-6 h-6 text-indigo-400" /> : <Sun className="w-6 h-6 text-amber-500" />}
                   <div>
                      <p className="font-bold text-slate-200">{profile.settings.darkMode ? 'Dark Sanctuary Mode' : 'Luminous Day Mode'}</p>
                      <p className="text-[10px] text-slate-500">Toggle between day and night themes</p>
                   </div>
                </div>
                <button 
                  onClick={() => updateProfile({ settings: { ...profile.settings, darkMode: !profile.settings.darkMode }})}
                  className={`w-14 h-7 rounded-full relative p-1 transition-all ${profile.settings.darkMode ? 'bg-indigo-600' : 'bg-amber-400'}`}
                >
                   <div className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow-lg transition-all ${profile.settings.darkMode ? 'right-1' : 'left-1'}`} />
                </button>
             </div>
          </div>
        )}

        <div className="mt-14 flex justify-end">
           <button 
             onClick={() => handleSave()}
             disabled={loading}
             className="px-10 py-5 bg-amber-500 text-slate-950 rounded-[1.5rem] font-black hover:bg-amber-400 transition-all transform hover:scale-105 active:scale-95 shadow-2xl shadow-amber-500/20 flex items-center gap-3 uppercase tracking-widest text-sm"
           >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
              {t.profile.updateBtn}
           </button>
        </div>
      </div>

      {/* Creator Credit Footer */}
      <footer className="text-center pb-10">
        <p className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-600 animate-pulse">
          made by :Matthews Hany
        </p>
      </footer>
    </div>
  );
};

export default ProfileHub;
