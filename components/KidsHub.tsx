
import React, { useState, useEffect } from 'react';
import { TRANSLATIONS } from '../constants';
import { Language, TriviaQuestion } from '../types';
import { gemini } from '../services/geminiService';
import { Gamepad2, Star, Award, RefreshCw, CheckCircle2, XCircle, HelpCircle, Eye } from 'lucide-react';
import { database } from '../services/databaseService';

const KidsHub: React.FC<{ language: Language }> = ({ language }) => {
  const t = TRANSLATIONS[language];
  const [questions, setQuestions] = useState<TriviaQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(true);
  const [showAnswer, setShowAnswer] = useState(false);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  
  const [riddle, setRiddle] = useState<{riddle: string, answer: string} | null>(null);
  const [showRiddleAnswer, setShowRiddleAnswer] = useState(false);
  const [activeSubTab, setActiveSubTab] = useState<'trivia' | 'riddle'>('trivia');

  const fetchQuestions = async () => {
    setLoading(true);
    try {
      const data = await gemini.generateTrivia(language);
      setQuestions(data);
      setCurrentIdx(0);
      setSelectedIdx(null);
      setShowAnswer(false);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const fetchRiddle = async () => {
    setLoading(true);
    try {
      const data = await gemini.generateRiddle(language);
      setRiddle(data);
      setShowRiddleAnswer(false);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (activeSubTab === 'trivia') fetchQuestions();
    else fetchRiddle();
  }, [language, activeSubTab]);

  const handleAnswer = (idx: number) => {
    if (showAnswer) return;
    setSelectedIdx(idx);
    setShowAnswer(true);
    if (idx === questions[currentIdx].correctAnswerIndex) {
      setScore(s => s + 10);
      database.updateStats({ score: database.getProfile().stats.score + 10 });
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="p-4 bg-teal-500/20 rounded-2xl shadow-xl shadow-teal-500/10 border border-teal-500/30">
            <Gamepad2 className="w-8 h-8 text-teal-400" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-teal-400">{t.kids.title}</h2>
            <div className="flex gap-2 mt-2">
              <button 
                onClick={() => setActiveSubTab('trivia')}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${activeSubTab === 'trivia' ? 'bg-orange-500 text-white' : 'bg-slate-800 text-slate-400'}`}
              >
                {t.kids.trivia}
              </button>
              <button 
                onClick={() => setActiveSubTab('riddle')}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${activeSubTab === 'riddle' ? 'bg-orange-500 text-white' : 'bg-slate-800 text-slate-400'}`}
              >
                {t.kids.riddle}
              </button>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="bg-indigo-900/40 border border-indigo-500/30 px-6 py-3 rounded-2xl flex items-center gap-3">
            <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
            <span className="font-bold text-xl text-indigo-100">{score}</span>
          </div>
        </div>
      </header>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <RefreshCw className="w-10 h-10 text-orange-500 animate-spin" />
          <p className="text-slate-400 font-bold uppercase tracking-widest text-sm">{t.art.loading}</p>
        </div>
      ) : activeSubTab === 'trivia' ? (
        <div className="max-w-3xl mx-auto space-y-6">
          {questions[currentIdx] && (
            <div className="glass-panel rounded-[3rem] p-8 md:p-12 shadow-2xl relative overflow-hidden group border-teal-500/20">
              <div className="absolute -top-10 -right-10 opacity-10 rotate-12 transition-transform group-hover:rotate-0">
                <Award className="w-48 h-48 text-teal-500" />
              </div>
              
              <h3 className="text-2xl md:text-3xl font-bold mb-10 relative z-10 leading-tight text-slate-100">{questions[currentIdx].question}</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative z-10">
                {questions[currentIdx].options.map((opt, i) => {
                  const isCorrect = i === questions[currentIdx].correctAnswerIndex;
                  const isSelected = i === selectedIdx;
                  let style = 'bg-slate-900/80 border-slate-700/50 hover:bg-slate-800 hover:scale-[1.02]';
                  
                  if (showAnswer) {
                    if (isCorrect) style = 'bg-green-500/30 border-green-500 text-green-100 scale-[1.02]';
                    else if (isSelected) style = 'bg-red-500/30 border-red-500 text-red-100';
                    else style = 'bg-slate-900/40 border-slate-800 opacity-50';
                  }

                  return (
                    <button
                      key={i}
                      disabled={showAnswer}
                      onClick={() => handleAnswer(i)}
                      className={`p-6 rounded-3xl border-2 text-left font-bold transition-all duration-300 flex items-center justify-between gap-4 ${style}`}
                    >
                      <span>{opt}</span>
                      {showAnswer && isCorrect && <CheckCircle2 className="w-6 h-6 text-green-400 shrink-0" />}
                      {showAnswer && isSelected && !isCorrect && <XCircle className="w-6 h-6 text-red-400 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {showAnswer && (
                <div className="mt-10 p-8 bg-indigo-950/40 rounded-[2rem] border-2 border-orange-500/30 animate-in slide-in-from-top-6">
                  <div className="flex items-center gap-3 mb-3">
                    <HelpCircle className="w-6 h-6 text-orange-400" />
                    <p className="text-orange-400 font-black text-lg uppercase tracking-wider">{t.kids.whoAmI}</p>
                  </div>
                  <p className="text-slate-200 text-lg leading-relaxed">{questions[currentIdx].explanation}</p>
                  <button 
                    onClick={() => {
                      if (currentIdx < questions.length - 1) {
                        setCurrentIdx(currentIdx + 1);
                        setShowAnswer(false);
                        setSelectedIdx(null);
                      } else {
                        fetchQuestions();
                      }
                    }}
                    className="mt-8 w-full py-4 bg-orange-500 text-white font-black rounded-2xl hover:bg-orange-400 transition-all transform hover:scale-[1.02] active:scale-95 shadow-xl shadow-orange-500/20 text-lg uppercase"
                  >
                    {currentIdx < questions.length - 1 ? (language === 'ar' ? 'التالي' : 'Next Question') : (language === 'ar' ? 'البدء من جديد' : 'Finish Quiz')}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      ) : (
        <div className="max-w-2xl mx-auto">
          {riddle && (
            <div className="glass-panel rounded-[3rem] p-12 text-center space-y-8 relative overflow-hidden border-orange-500/20">
               <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-teal-500 via-orange-500 to-indigo-500" />
               <HelpCircle className="w-20 h-20 text-orange-400 mx-auto animate-bounce" />
               <h3 className="text-3xl font-bold text-slate-100 leading-relaxed italic">"{riddle.riddle}"</h3>
               
               <div className="pt-6">
                {!showRiddleAnswer ? (
                  <button 
                    onClick={() => setShowRiddleAnswer(true)}
                    className="px-10 py-5 bg-teal-500 text-white rounded-2xl font-black text-xl hover:bg-teal-400 transition transform hover:scale-110 shadow-xl shadow-teal-500/20 flex items-center gap-3 mx-auto"
                  >
                    <Eye className="w-6 h-6" />
                    {t.kids.reveal}
                  </button>
                ) : (
                  <div className="animate-in zoom-in duration-500 space-y-6">
                    <div className="p-8 bg-green-500/20 border-2 border-green-500 rounded-3xl">
                      <p className="text-green-400 font-black text-xs uppercase tracking-[0.3em] mb-2">{t.kids.correct}</p>
                      <p className="text-4xl font-black text-white">{riddle.answer}</p>
                    </div>
                    <button 
                      onClick={fetchRiddle}
                      className="px-8 py-4 bg-slate-800 text-slate-300 rounded-xl font-bold hover:bg-slate-700 transition"
                    >
                      {language === 'ar' ? 'لغز آخر' : 'Another Riddle'}
                    </button>
                  </div>
                )}
               </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default KidsHub;
