
import React, { useState } from 'react';
import { TRANSLATIONS } from '../constants';
import { Language } from '../types';
import { Palette, Download, Upload, Sparkles, Loader2, Image as ImageIcon } from 'lucide-react';
import { gemini } from '../services/geminiService';

const HolyArtStudio: React.FC<{ language: Language }> = ({ language }) => {
  const t = TRANSLATIONS[language];
  const [prompt, setPrompt] = useState('');
  const [preset, setPreset] = useState(t.art.presets[0]);
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    try {
      if (selectedFile) {
        const reader = new FileReader();
        reader.onload = async () => {
          const base64 = (reader.result as string).split(',')[1];
          const url = await gemini.transformImage(base64, `${preset}: ${prompt}`, selectedFile.type);
          setResult(url);
          setLoading(false);
        };
        reader.readAsDataURL(selectedFile);
      } else {
        const url = await gemini.generateHighQualityArt(prompt, preset);
        setResult(url);
        setLoading(false);
      }
    } catch (e) {
      console.error(e);
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <header className="flex items-center gap-4">
        <div className="p-4 bg-amber-500/20 rounded-2xl shadow-xl">
          <Palette className="w-8 h-8 text-amber-500" />
        </div>
        <h2 className="text-3xl font-bold text-amber-500">{t.art.title}</h2>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="glass-panel p-6 rounded-3xl space-y-6">
            <div className="space-y-3">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Inspiration Prompt</label>
              <textarea 
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe the sacred scene (e.g., The Resurrection in gold and blue)..."
                className="w-full bg-slate-950 border border-slate-700/50 rounded-xl p-4 h-32 focus:ring-2 focus:ring-amber-500/30 outline-none resize-none"
              />
            </div>

            <div className="space-y-3">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Artistic Style</label>
              <div className="grid grid-cols-2 gap-2">
                {t.art.presets.map(p => (
                  <button 
                    key={p} 
                    onClick={() => setPreset(p)}
                    className={`p-3 rounded-xl border text-sm font-medium transition-all ${preset === p ? 'border-amber-500 bg-amber-500/10 text-amber-500' : 'border-slate-800 text-slate-500 hover:bg-slate-800'}`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Source Image (Optional)</label>
              <label className="flex items-center justify-center gap-3 w-full p-4 border-2 border-dashed border-slate-700/50 rounded-xl cursor-pointer hover:bg-slate-800/50 transition">
                <Upload className="w-5 h-5 text-slate-400" />
                <span className="text-sm text-slate-400">{selectedFile ? selectedFile.name : t.art.edit}</span>
                <input type="file" className="hidden" onChange={(e) => setSelectedFile(e.target.files?.[0] || null)} />
              </label>
            </div>

            <button 
              onClick={handleGenerate}
              disabled={loading || !prompt}
              className="w-full py-4 bg-amber-500 text-slate-950 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-amber-400 transition-all transform hover:scale-[1.02] active:scale-95 disabled:opacity-50 shadow-lg shadow-amber-500/20"
            >
              {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <Sparkles className="w-6 h-6" />}
              {t.art.generate}
            </button>
          </div>
        </div>

        <div className="glass-panel rounded-3xl min-h-[400px] flex flex-col items-center justify-center relative overflow-hidden group">
          {result ? (
            <>
              <img src={result} className="w-full h-full object-cover animate-in fade-in duration-700" alt="Sacred Art" />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <a href={result} download="LightShepherd_Art.png" className="p-4 bg-amber-500 text-slate-950 rounded-full hover:scale-110 transition shadow-2xl">
                  <Download className="w-8 h-8" />
                </a>
              </div>
            </>
          ) : (
            <div className="text-center space-y-4 opacity-30">
              <ImageIcon className="w-24 h-24 mx-auto" />
              <p className="text-lg italic font-medium">{loading ? t.art.loading : 'Your artwork will appear here'}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HolyArtStudio;
