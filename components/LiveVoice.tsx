
import React, { useState, useEffect, useRef } from 'react';
import { TRANSLATIONS } from '../constants';
import { Language } from '../types';
import { Mic2, MicOff, Loader2, ShieldCheck, Zap, Activity, User, Sparkles } from 'lucide-react';
import { gemini } from '../services/geminiService';

const LiveVoice: React.FC<{ language: Language }> = ({ language }) => {
  const t = TRANSLATIONS[language];
  const isRtl = language === 'ar';
  const [isActive, setIsActive] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedVoice, setSelectedVoice] = useState('Zephyr');
  
  const recognitionRef = useRef<any>(null);
  const audioContextRef = useRef<AudioContext | null>(null);

  const availableVoices = [
    { id: 'Zephyr', icon: '🌬️' },
    { id: 'Kore', icon: '📜' },
    { id: 'Puck', icon: '✨' },
    { id: 'Charon', icon: '⚓' }
  ];

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = language === 'ar' ? 'ar-SA' : 'en-US';

      recognitionRef.current.onresult = async (event: any) => {
        const transcript = event.results[event.results.length - 1][0].transcript;
        console.log("User voice input:", transcript);
        
        setIsProcessing(true);
        try {
          const advice = await gemini.getAdvice(transcript, language);
          const base64Audio = await gemini.generateSpeech(advice, selectedVoice);
          if (base64Audio) {
            await playGeminiAudio(base64Audio);
          } else {
            // Fallback to local synthesis if API fails
            speakLocally(advice);
          }
        } catch (e) {
          console.error(e);
        } finally {
          setIsProcessing(false);
        }
      };

      recognitionRef.current.onend = () => {
        if (isActive) recognitionRef.current.start();
      };
    }

    return () => {
      stopSession();
    };
  }, [language, isActive, selectedVoice]);

  const decode = (base64: string) => {
    const binaryString = atob(base64);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes;
  };

  const decodeAudioData = async (data: Uint8Array, ctx: AudioContext, sampleRate: number, numChannels: number): Promise<AudioBuffer> => {
    const dataInt16 = new Int16Array(data.buffer);
    const frameCount = dataInt16.length / numChannels;
    const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);
    for (let channel = 0; channel < numChannels; channel++) {
      const channelData = buffer.getChannelData(channel);
      for (let i = 0; i < frameCount; i++) {
        channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
      }
    }
    return buffer;
  };

  const playGeminiAudio = async (base64: string) => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
    }
    const ctx = audioContextRef.current;
    if (ctx.state === 'suspended') await ctx.resume();
    
    const audioBuffer = await decodeAudioData(decode(base64), ctx, 24000, 1);
    const source = ctx.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(ctx.destination);
    source.start();
  };

  const speakLocally = (text: string) => {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language === 'ar' ? 'ar-SA' : 'en-US';
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  };

  const startSession = async () => {
    setIsConnecting(true);
    // Initialize AudioContext on first interaction
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
    }
    
    setTimeout(() => {
      setIsActive(true);
      setIsConnecting(false);
      if (recognitionRef.current) recognitionRef.current.start();
      const welcome = isRtl ? "أهلاً بك في المحادثة الحية. أنا أسمعك الآن." : "Welcome to our live conversation. I am listening.";
      gemini.generateSpeech(welcome, selectedVoice).then(base64 => {
        if (base64) playGeminiAudio(base64);
        else speakLocally(welcome);
      });
    }, 1000);
  };

  const stopSession = () => {
    setIsActive(false);
    if (recognitionRef.current) recognitionRef.current.stop();
    window.speechSynthesis.cancel();
  };

  return (
    <div className="flex flex-col items-center justify-center py-6 space-y-10 max-w-5xl mx-auto w-full animate-in fade-in duration-700">
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-[10px] font-black uppercase tracking-widest">
           <Zap className="w-3 h-3 animate-pulse" />
           {t.live.subtitle}
        </div>
        <h2 className="text-4xl md:text-5xl font-black gold-gradient-text uppercase tracking-[0.2em] leading-tight">{t.live.title}</h2>
      </div>

      {/* Voice Selection Grid */}
      <div className="w-full max-w-2xl space-y-6">
        <h3 className="text-center text-[10px] font-black text-slate-500 uppercase tracking-[0.4em]">{t.live.voiceSelect}</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {availableVoices.map((v) => (
            <button
              key={v.id}
              onClick={() => setSelectedVoice(v.id)}
              disabled={isActive}
              className={`p-4 rounded-3xl glass-panel border-2 transition-all flex flex-col items-center gap-2 group ${selectedVoice === v.id ? 'border-amber-500 bg-amber-500/10 shadow-lg' : 'border-slate-800 text-slate-500 hover:border-slate-700 opacity-60'}`}
            >
              <span className="text-2xl group-hover:scale-125 transition-transform">{v.icon}</span>
              <div className="text-center">
                <p className={`font-black text-xs ${selectedVoice === v.id ? 'text-amber-400' : 'text-slate-400'}`}>
                  {(t.live.voices as any)[v.id].name}
                </p>
                <p className="text-[8px] uppercase tracking-wider text-slate-600">
                  {(t.live.voices as any)[v.id].desc}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="relative group py-10">
        {isActive && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-48 h-48 bg-amber-500/20 rounded-full animate-ping" />
            <div className="absolute w-64 h-64 bg-amber-500/10 rounded-full animate-pulse blur-3xl" />
          </div>
        )}
        
        <button 
          onClick={isActive ? stopSession : startSession}
          disabled={isConnecting}
          className={`relative z-10 w-48 h-48 rounded-full flex flex-col items-center justify-center transition-all transform hover:scale-105 active:scale-95 shadow-[0_20px_50px_rgba(0,0,0,0.4)] border-4 ${isActive ? 'bg-red-500 border-red-400 shadow-red-500/30' : 'bg-amber-500 border-amber-400 shadow-amber-500/30'}`}
        >
          {isConnecting || isProcessing ? (
            <Loader2 className="w-16 h-16 animate-spin text-slate-950" />
          ) : isActive ? (
            <>
              <MicOff className="w-12 h-12 text-slate-950 mb-2" />
              <span className="text-[8px] font-black text-slate-900 uppercase tracking-widest">End Session</span>
            </>
          ) : (
            <>
              <Mic2 className="w-12 h-12 text-slate-950 mb-2" />
              <span className="text-[8px] font-black text-slate-900 uppercase tracking-widest">Start Voice</span>
            </>
          )}
        </button>
      </div>

      {isActive && (
        <div className="flex flex-col items-center gap-4 animate-in fade-in">
          <p className="text-xs font-bold text-amber-500/60 uppercase tracking-widest animate-pulse">
            {isProcessing ? t.live.processing : t.live.listening}
          </p>
          <div className="flex items-center gap-3 h-10">
            {[1,2,3,4,5,6,7,8].map(i => (
              <div 
                key={i} 
                className={`w-1 bg-amber-500 rounded-full transition-all duration-300 ${isProcessing ? 'animate-bounce' : 'animate-pulse'}`} 
                style={{ 
                  height: isProcessing ? '100%' : `${20 + Math.random() * 80}%`, 
                  animationDelay: `${i * 0.1}s`
                }} 
              />
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-xl opacity-60">
        <div className="glass-panel px-6 py-4 rounded-2xl border-amber-500/10 flex items-center gap-3">
          <ShieldCheck className="w-4 h-4 text-amber-500" />
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Gemini 2.5 TTS Engine</p>
        </div>
        <div className="glass-panel px-6 py-4 rounded-2xl border-blue-500/10 flex items-center gap-3">
          <Activity className="w-4 h-4 text-blue-500" />
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Luminous Cloud Sync</p>
        </div>
      </div>
    </div>
  );
};

export default LiveVoice;
