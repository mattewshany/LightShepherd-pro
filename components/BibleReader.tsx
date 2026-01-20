
import React, { useState, useMemo } from 'react';
import { TRANSLATIONS, BIBLE_BOOKS } from '../constants';
import { Language } from '../types';
import { Search, Plus, Minus, Loader2, Book, List, Volume2, Square, ChevronDown, ChevronLeft, ChevronRight, Hash, Globe } from 'lucide-react';
import { gemini } from '../services/geminiService';
import { database } from '../services/databaseService';

interface BibleReaderProps {
  language: Language;
  fontSize: number;
  setFontSize: (size: number) => void;
}

const BibleReader: React.FC<BibleReaderProps> = ({ language, fontSize, setFontSize }) => {
  const t = TRANSLATIONS[language];
  const isRtl = language === 'ar';
  
  const [query, setQuery] = useState('');
  const [currentRef, setCurrentRef] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [content, setContent] = useState<string | null>(null);
  const [translation, setTranslation] = useState(language === 'ar' ? 'Smith & Van Dyke' : 'KJV');
  const [fontFamily, setFontFamily] = useState(isRtl ? 'font-amiri' : 'font-merriweather');
  const [isSpeaking, setIsSpeaking] = useState(false);
  
  const [showBookSelector, setShowBookSelector] = useState(false);
  const [selectedBook, setSelectedBook] = useState<string | null>(null);
  const [showChapterSelector, setShowChapterSelector] = useState(false);

  const books = useMemo(() => BIBLE_BOOKS[language], [language]);

  const fetchChapter = async (forcedQuery?: string) => {
    const q = forcedQuery || query;
    if (!q.trim()) return;
    stopAudio();
    setLoading(true);
    try {
      const text = await gemini.fetchBibleChapter(q, language, translation);
      setContent(text);
      setCurrentRef(q);
      if (forcedQuery) setQuery(forcedQuery);
      setShowBookSelector(false);
      setShowChapterSelector(false);
      database.addToHistory(`Read Bible: ${q}`);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const stopAudio = () => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  };

  const handleListen = () => {
    if (isSpeaking) {
      stopAudio();
      return;
    }
    if (!content) return;
    const cleanText = content.replace(/\*\*(\d+)\)\*\*/g, '').replace(/<br\s*\/?>/gi, ' ');
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = language === 'ar' ? 'ar-SA' : 'en-US';
    utterance.onend = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleBookSelect = (book: string) => {
    setSelectedBook(book);
    setShowChapterSelector(true);
  };

  const handleChapterSelect = (chapter: number) => {
    const q = `${selectedBook} ${chapter}`;
    fetchChapter(q);
  };

  const handleNavigate = (direction: 'prev' | 'next') => {
    const activeRef = currentRef || query;
    const match = activeRef.match(/^(.*?)\s+(\d+)$/);
    if (match) {
      const book = match[1];
      const chapter = parseInt(match[2]);
      const newChapter = direction === 'next' ? chapter + 1 : Math.max(1, chapter - 1);
      fetchChapter(`${book} ${newChapter}`);
    }
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto animate-in fade-in duration-700">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="p-4 bg-amber-500/10 rounded-3xl border border-amber-500/20 shadow-xl">
            <Book className="w-10 h-10 text-amber-500" />
          </div>
          <div>
            <h2 className={`text-4xl font-black ${isRtl ? 'font-amiri' : 'font-merriweather'} text-amber-500`}>
              {t.bible.title}
            </h2>
            <div className="flex items-center gap-2 text-slate-500 text-[10px] font-black uppercase tracking-widest mt-1">
               <Globe className="w-3 h-3" />
               Connected to Divine Cloud
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 glass-panel px-4 py-2 rounded-2xl border-white/5">
             <button onClick={() => setFontSize(Math.max(14, fontSize - 2))} className="p-2 hover:text-amber-500 transition"><Minus className="w-4 h-4"/></button>
             <span className="text-sm font-black w-12 text-center text-amber-500">{fontSize}px</span>
             <button onClick={() => setFontSize(Math.min(40, fontSize + 2))} className="p-2 hover:text-amber-500 transition"><Plus className="w-4 h-4"/></button>
          </div>
        </div>
      </header>

      <div className="flex flex-col md:flex-row gap-4">
        {/* Book Selector Button */}
        <button 
          onClick={() => setShowBookSelector(!showBookSelector)}
          className={`flex-shrink-0 px-8 py-5 glass-panel rounded-[2rem] border-2 flex items-center gap-4 font-black text-sm uppercase tracking-widest transition-all ${showBookSelector ? 'border-amber-500 text-amber-500' : 'border-slate-800 text-slate-400 hover:border-slate-700'}`}
        >
          <List className="w-6 h-6" />
          {selectedBook || t.bible.selectBook}
          <ChevronDown className={`w-4 h-4 transition-transform ${showBookSelector ? 'rotate-180' : ''}`} />
        </button>

        {/* Search Bar */}
        <div className="relative group flex-1">
          <input 
            type="text" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && fetchChapter()}
            placeholder={t.bible.search}
            className="w-full bg-slate-900/80 border-2 border-slate-700/50 rounded-[2rem] px-16 py-5 focus:ring-8 focus:ring-amber-500/10 focus:border-amber-500/50 outline-none transition-all placeholder:text-slate-700 text-xl font-medium"
          />
          <Search className={`absolute ${isRtl ? 'right-6' : 'left-6'} top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-amber-500 transition-all w-6 h-6`} />
        </div>

        {content && (
          <button 
            onClick={handleListen}
            className={`px-8 py-5 rounded-[2rem] flex items-center justify-center gap-4 font-black uppercase tracking-widest transition-all shadow-2xl ${isSpeaking ? 'bg-red-500 text-white' : 'bg-amber-500 text-slate-950 hover:scale-105'}`}
          >
            {isSpeaking ? <Square className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
            {isSpeaking ? (isRtl ? 'إيقاف' : 'Stop') : (isRtl ? 'استماع' : 'Listen')}
          </button>
        )}
      </div>

      {/* Modern Book Selection Modal/Overlay */}
      {showBookSelector && (
        <div className="glass-panel rounded-[3rem] p-8 border-amber-500/30 shadow-[0_30px_100px_rgba(0,0,0,0.6)] animate-in zoom-in duration-300">
          {!showChapterSelector ? (
            <div className="space-y-8">
              <div className="flex items-center justify-between border-b border-white/5 pb-4">
                 <h3 className="text-xl font-black text-amber-500 uppercase tracking-widest">{t.bible.selectBook}</h3>
                 <button onClick={() => setShowBookSelector(false)} className="text-slate-500 hover:text-white transition">X</button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 max-h-[400px] overflow-y-auto pr-4 custom-scrollbar">
                {books.map((book) => (
                  <button 
                    key={book}
                    onClick={() => handleBookSelect(book)}
                    className="p-4 rounded-2xl bg-slate-800/40 border border-slate-700/50 hover:border-amber-500 hover:bg-amber-500/10 transition-all text-xs font-bold text-slate-300 text-center"
                  >
                    {book}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-8">
              <div className="flex items-center justify-between border-b border-white/5 pb-4">
                 <button onClick={() => setShowChapterSelector(false)} className="flex items-center gap-2 text-amber-500 font-bold hover:underline">
                    {isRtl ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
                    {selectedBook}
                 </button>
                 <h3 className="text-xl font-black text-slate-400 uppercase tracking-widest">{t.bible.selectChapter}</h3>
              </div>
              <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-3">
                {Array.from({ length: 50 }, (_, i) => i + 1).map((n) => (
                  <button 
                    key={n}
                    onClick={() => handleChapterSelect(n)}
                    className="aspect-square rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center font-black text-slate-400 hover:bg-amber-500 hover:text-slate-950 transition-all"
                  >
                    {n}
                  </button>
                ))}
                <div className="col-span-full py-4 text-center">
                   <p className="text-[10px] text-slate-600 uppercase tracking-widest">Chapters dynamically loaded from Cloud</p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Reader View */}
      <div className="glass-panel rounded-[4rem] p-10 md:p-24 min-h-[800px] shadow-2xl relative overflow-hidden group">
        <div className="absolute inset-0 bg-[#f8f5f0] opacity-[0.02] pointer-events-none" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')] opacity-10 pointer-events-none" />
        
        {loading ? (
          <div className="flex flex-col items-center justify-center h-[500px] gap-8">
             <div className="relative">
                <div className="absolute inset-0 bg-amber-500/20 blur-3xl animate-pulse rounded-full" />
                <Loader2 className="w-20 h-20 text-amber-500 animate-spin relative" />
             </div>
             <p className="text-slate-500 font-black uppercase tracking-[0.5em] text-sm animate-pulse">Illuminating the Word...</p>
          </div>
        ) : content ? (
          <div className="relative z-10 animate-in fade-in slide-up duration-1000">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 border-b border-amber-500/10 pb-10 gap-6">
              <div className="flex items-center gap-8">
                <button onClick={() => handleNavigate('prev')} className="p-4 bg-slate-800/40 rounded-full border border-slate-700/50 hover:bg-amber-500 hover:text-slate-950 transition-all shadow-xl">
                  {isRtl ? <ChevronRight className="w-8 h-8" /> : <ChevronLeft className="w-8 h-8" />}
                </button>
                <div className="text-center md:text-left">
                  <h3 className={`text-5xl ${isRtl ? 'font-amiri' : 'font-merriweather'} font-black text-amber-500`}>{currentRef || query}</h3>
                  <p className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-600 mt-2">{translation}</p>
                </div>
                <button onClick={() => handleNavigate('next')} className="p-4 bg-slate-800/40 rounded-full border border-slate-700/50 hover:bg-amber-500 hover:text-slate-950 transition-all shadow-xl">
                  {isRtl ? <ChevronLeft className="w-8 h-8" /> : <ChevronRight className="w-8 h-8" />}
                </button>
              </div>
            </div>

            <div 
              className={`leading-[2.5] ${fontFamily} text-slate-200 selection:bg-amber-500/30 text-justify`} 
              style={{ fontSize: `${fontSize}px` }}
              dangerouslySetInnerHTML={{ __html: content.replace(/\*\*(\d+)\)\*\*/g, '<span class="text-amber-500 font-black mr-6 italic opacity-80 inline-block border-b-2 border-amber-500/20 px-2 shadow-sm bg-amber-500/5 rounded">[$1]</span>') }}
            />
            
            <footer className="mt-20 pt-10 border-t border-white/5 flex flex-col items-center gap-4 opacity-30">
               <Hash className="w-8 h-8" />
               <p className="text-xs font-serif italic">This chapter was retrieved from the cloud via Gemini Intelligence.</p>
            </footer>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-[500px] space-y-8">
             <div className="w-32 h-32 bg-amber-500/5 rounded-full flex items-center justify-center border border-amber-500/10">
                <Book className="w-16 h-16 text-amber-500/20" />
             </div>
             <div className="text-center max-w-lg space-y-4">
                <p className={`italic text-3xl font-medium tracking-wide text-slate-500 ${isRtl ? 'font-amiri' : 'font-merriweather'}`}>
                  "{isRtl ? 'كلمتك هي مصباح لرجلي ونور لسبيلي' : 'Your word is a lamp for my feet, a light on my path'}"
                </p>
                <p className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-700">Select a book or search above to begin your study.</p>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BibleReader;
