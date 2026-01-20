
import React, { useState, useRef, useEffect } from 'react';
import { TRANSLATIONS } from '../constants';
import { Language, Denomination } from '../types';
import { gemini } from '../services/geminiService';
import { Send, Sparkles, User, Bot, Loader2, ExternalLink, GraduationCap, Users, History } from 'lucide-react';

interface AICompanionProps {
  language: Language;
  denomination: Denomination;
}

const AICompanion: React.FC<AICompanionProps> = ({ language, denomination }) => {
  const t = TRANSLATIONS[language];
  const [messages, setMessages] = useState<{role: 'user' | 'assistant', content: string, sources?: any[]}[]>([]);
  const [input, setInput] = useState('');
  const [mode, setMode] = useState('General Guidance');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);

    try {
      const result = await gemini.askTheologian(userMsg, denomination, language, mode);
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: result.text || '...', 
        sources: result.sources 
      }]);
    } catch (e) {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Divine connection interrupted. Please try again.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  const modes = [
    { id: 'General Guidance', icon: Users, label: t.companion.modes.general },
    { id: 'Bible Study', icon: GraduationCap, label: t.companion.modes.study },
    { id: 'Patristics', icon: History, label: t.companion.modes.patristics },
    { id: 'Youth Corner', icon: Sparkles, label: t.companion.modes.youth }
  ];

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] max-w-5xl mx-auto">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-6">
        {modes.map(m => (
          <button 
            key={m.id}
            onClick={() => setMode(m.id)}
            className={`p-3 rounded-xl border-2 flex items-center justify-center gap-2 transition-all text-xs font-bold ${mode === m.id ? 'border-amber-500 bg-amber-500/10 text-amber-500' : 'border-slate-800 text-slate-500 hover:bg-slate-800'}`}
          >
            <m.icon className="w-4 h-4" />
            <span className="hidden sm:inline">{m.label}</span>
          </button>
        ))}
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto mb-6 space-y-6 pr-4 custom-scrollbar">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full space-y-8 animate-in fade-in zoom-in duration-1000">
            <div className="relative">
              <div className="absolute inset-0 bg-amber-500/20 blur-3xl rounded-full animate-pulse" />
              <div className="relative w-32 h-32 bg-slate-900/50 rounded-full flex items-center justify-center border border-amber-500/20 shadow-2xl">
                <Bot className="w-16 h-16 text-amber-500 drop-shadow-[0_0_10px_rgba(245,158,11,0.5)]" />
              </div>
            </div>
            <p className="text-2xl md:text-3xl italic font-bold max-w-lg text-center text-slate-300 drop-shadow-sm leading-relaxed font-merriweather">
              "Ask and it will be given to you; seek and you will find..."
            </p>
          </div>
        )}
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2 duration-300`}>
            <div className={`max-w-[90%] md:max-w-[75%] p-5 rounded-3xl flex flex-col gap-3 shadow-xl ${
              msg.role === 'user' 
                ? 'bg-amber-500 text-slate-950 rounded-tr-none' 
                : 'glass-panel text-slate-200 rounded-tl-none border-amber-500/10'
            }`}>
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${msg.role === 'user' ? 'bg-slate-950/20' : 'bg-amber-500/10'}`}>
                  {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4 text-amber-500" />}
                </div>
                <span className="text-[10px] uppercase font-black tracking-widest opacity-60">
                  {msg.role === 'user' ? 'Seeker' : mode}
                </span>
              </div>
              <p className="text-sm md:text-base leading-relaxed whitespace-pre-wrap">{msg.content}</p>
              
              {msg.sources && msg.sources.length > 0 && (
                <div className="mt-4 pt-4 border-t border-slate-700/30">
                  <span className="text-[10px] font-black uppercase text-amber-500/60 block mb-2">Sources:</span>
                  <div className="flex flex-wrap gap-2">
                    {msg.sources.map((chunk: any, idx: number) => (
                      chunk.web && (
                        <a key={idx} href={chunk.web.uri} target="_blank" rel="noopener" className="flex items-center gap-2 px-2 py-1 bg-slate-950/40 rounded text-[10px] hover:bg-slate-950 transition border border-slate-800">
                          <ExternalLink className="w-3 h-3" />
                          <span className="truncate max-w-[150px]">{chunk.web.title}</span>
                        </a>
                      )
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start animate-pulse">
            <div className="glass-panel p-5 rounded-3xl rounded-tl-none border-amber-500/20 flex items-center gap-4">
              <Loader2 className="w-6 h-6 animate-spin text-amber-500" />
              <span className="text-sm font-medium text-amber-500/60 uppercase tracking-widest">Divine Reflection...</span>
            </div>
          </div>
        )}
      </div>

      <div className="relative">
        <div className="absolute inset-0 bg-amber-500/10 blur-2xl rounded-full opacity-20 pointer-events-none" />
        <textarea
          rows={1}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSend())}
          placeholder={t.companion.placeholder}
          className="w-full bg-slate-900/90 border-2 border-slate-700/50 rounded-[2rem] px-8 py-5 pr-20 focus:ring-4 focus:ring-amber-500/20 focus:border-amber-500/50 outline-none transition-all resize-none shadow-2xl text-lg"
        />
        <button 
          onClick={handleSend}
          disabled={isLoading || !input.trim()}
          className="absolute right-4 bottom-4 p-4 bg-amber-500 text-slate-950 rounded-2xl hover:bg-amber-400 disabled:opacity-50 transition transform hover:scale-110 active:scale-95 shadow-xl shadow-amber-500/20"
        >
          <Send className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

export default AICompanion;
