import React, { useState, useEffect } from 'react';
import { Sparkles, Layers, Loader2, ArrowRight, Trash2, Monitor } from 'lucide-react';
import { Presentation, OutlineItem, ThemeConfig } from '../types/presentation';
import { StorageManager } from '../lib/storage';

interface DashboardProps {
  user: { name: string; email: string };
  onOpenPresentation: (p: Presentation) => void;
  onOpenTemplates: () => void;
}

const DEFAULT_THEME: ThemeConfig = {
  id: 'modern-dark',
  name: 'Modern Dark',
  primary: '#8b5cf6',
  secondary: '#6366f1',
  accent: '#10b981',
  background: '#0f172a',
  textColor: '#f8fafc',
  fontFamily: 'Inter'
};

export default function Dashboard({ user, onOpenPresentation, onOpenTemplates }: DashboardProps) {
  const [prompt, setPrompt] = useState('');
  const [slideCount, setSlideCount] = useState(8);
  const [language, setLanguage] = useState('English');
  const [type, setType] = useState('Business');
  const [tone, setTone] = useState('Professional');

  const [step, setStep] = useState<'input' | 'outline'>('input');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isGeneratingSlides, setIsGeneratingSlides] = useState(false);

  const [generatedTitle, setGeneratedTitle] = useState('');
  const [outline, setOutline] = useState<OutlineItem[]>([]);
  const [presentations, setPresentations] = useState<Presentation[]>([]);

  useEffect(() => {
    setPresentations(StorageManager.getPresentations());
  }, []);

  const handleGenerateOutline = async () => {
    if (!prompt.trim()) return;
    setIsAnalyzing(true);

    try {
      const res = await fetch('http://localhost:5000/api/generate-outline', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, slideCount, language, type, tone })
      });
      const data = await res.json();
      setGeneratedTitle(data.title);
      setOutline(data.outline);
      setStep('outline');
    } catch (err) {
      alert('Error connecting to backend API server. Make sure node server/index.js is running.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleBuildFinalSlides = async () => {
    setIsGeneratingSlides(true);

    try {
      const res = await fetch('http://localhost:5000/api/generate-slides', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: generatedTitle,
          outline,
          theme: DEFAULT_THEME,
          language
        })
      });
      const data = await res.json();

      const newPresentation: Presentation = {
        id: `pres-${Date.now()}`,
        title: generatedTitle,
        description: prompt,
        language,
        slides: data.slides,
        theme: DEFAULT_THEME,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      StorageManager.savePresentation(newPresentation);
      onOpenPresentation(newPresentation);
    } catch (err) {
      alert('Failed to generate complete presentation slides.');
    } finally {
      setIsGeneratingSlides(false);
    }
  };

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    StorageManager.deletePresentation(id);
    setPresentations(StorageManager.getPresentations());
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      {/* AI Presentation Generator Box */}
      <div className="bg-gradient-to-b from-slate-900 to-slate-900/50 border border-violet-500/20 rounded-3xl p-8 shadow-2xl relative overflow-hidden mb-12">
        <div className="absolute top-0 right-0 w-96 h-96 bg-violet-600/10 blur-3xl rounded-full pointer-events-none" />

        <div className="max-w-3xl">
          <div className="flex items-center space-x-2 text-violet-400 font-semibold text-sm mb-3">
            <Sparkles className="w-4 h-4" />
            <span>AI Presentation Engine</span>
          </div>

          <h1 className="text-3xl font-extrabold text-white mb-3">
            What presentation do you want to create today?
          </h1>
          <p className="text-slate-400 text-sm mb-6">
            Enter your idea, select options, and let Gemini AI generate full slides with content and layout structures.
          </p>

          {step === 'input' ? (
            <div className="space-y-6">
              <div>
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="e.g. Create a 10-slide presentation about artificial intelligence in medicine..."
                  className="w-full bg-slate-950/80 border border-slate-800 rounded-2xl p-4 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 resize-none h-28 text-sm"
                />
              </div>

              {/* Grid Options */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-400 block mb-1">Slides Count</label>
                  <select 
                    value={slideCount} 
                    onChange={(e) => setSlideCount(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-300 focus:outline-none focus:border-violet-500"
                  >
                    {[5, 8, 10, 12, 15, 20].map(num => <option key={num} value={num}>{num} Slides</option>)}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-400 block mb-1">Language</label>
                  <select 
                    value={language} 
                    onChange={(e) => setLanguage(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-300 focus:outline-none focus:border-violet-500"
                  >
                    {['English', 'Uzbek', 'Russian', 'Turkish', 'Kazakh'].map(lang => <option key={lang} value={lang}>{lang}</option>)}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-400 block mb-1">Type</label>
                  <select 
                    value={type} 
                    onChange={(e) => setType(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-300 focus:outline-none focus:border-violet-500"
                  >
                    {['Business', 'Pitch Deck', 'Education', 'Medical', 'Marketing', 'Report'].map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-400 block mb-1">Tone</label>
                  <select 
                    value={tone} 
                    onChange={(e) => setTone(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-300 focus:outline-none focus:border-violet-500"
                  >
                    {['Professional', 'Creative', 'Academic', 'Minimal', 'Corporate'].map(tn => <option key={tn} value={tn}>{tn}</option>)}
                  </select>
                </div>
              </div>

              <button
                disabled={isAnalyzing || !prompt.trim()}
                onClick={handleGenerateOutline}
                className="w-full md:w-auto bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold px-8 py-3.5 rounded-xl shadow-lg shadow-violet-600/30 transition flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Analyzing Request & Generating Outline...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    <span>Generate Presentation Outline</span>
                  </>
                )}
              </button>
            </div>
          ) : (
            /* Outline Preview & Editor */
            <div className="space-y-6">
              <div className="flex justify-between items-center bg-slate-950/60 p-4 rounded-xl border border-slate-800">
                <div>
                  <span className="text-xs text-violet-400 font-semibold uppercase tracking-wider">Suggested Title</span>
                  <h2 className="text-xl font-bold text-white">{generatedTitle}</h2>
                </div>
                <button 
                  onClick={() => setStep('input')}
                  className="text-xs text-slate-400 hover:text-white underline"
                >
                  Edit Prompt
                </button>
              </div>

              <div className="space-y-3 max-h-80 overflow-y-auto pr-2">
                {outline.map((item, idx) => (
                  <div key={item.id} className="flex items-start space-x-3 bg-slate-950 border border-slate-800/80 p-3 rounded-xl">
                    <span className="text-violet-400 font-bold text-xs bg-violet-950 px-2 py-1 rounded-md">
                      #{idx + 1}
                    </span>
                    <div className="flex-1">
                      <input 
                        type="text" 
                        value={item.title} 
                        onChange={(e) => {
                          const newOutline = [...outline];
                          newOutline[idx].title = e.target.value;
                          setOutline(newOutline);
                        }}
                        className="bg-transparent font-semibold text-slate-100 text-sm focus:outline-none w-full"
                      />
                      <p className="text-xs text-slate-400">{item.summary}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center space-x-4">
                <button
                  disabled={isGeneratingSlides}
                  onClick={handleBuildFinalSlides}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-8 py-3.5 rounded-xl shadow-lg shadow-emerald-600/30 transition flex items-center space-x-2 disabled:opacity-50"
                >
                  {isGeneratingSlides ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Designing & Building Slides...</span>
                    </>
                  ) : (
                    <>
                      <span>Build Full Presentation</span>
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Presentations List Section */}
      <div>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Layers className="w-5 h-5 text-violet-400" />
            My Presentations ({presentations.length})
          </h2>
          <button 
            onClick={onOpenTemplates}
            className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1.5 rounded-lg border border-slate-700 transition"
          >
            Browse Gallery Templates
          </button>
        </div>

        {presentations.length === 0 ? (
          <div className="text-center py-16 bg-slate-900/30 rounded-2xl border border-dashed border-slate-800">
            <p className="text-slate-400 text-sm mb-4">No presentations found. Create your first one using Gemini AI above!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {presentations.map((p) => (
              <div 
                key={p.id} 
                onClick={() => onOpenPresentation(p)}
                className="bg-slate-900/80 border border-slate-800 hover:border-violet-500/50 rounded-2xl p-5 cursor-pointer transition duration-200 group relative flex flex-col justify-between"
              >
                <div>
                  <div className="h-36 bg-slate-950 rounded-xl mb-4 flex items-center justify-center relative overflow-hidden border border-slate-800/80">
                    <Monitor className="w-10 h-10 text-slate-700 group-hover:text-violet-400 transition" />
                    <span className="absolute bottom-2 right-2 bg-slate-900/90 text-slate-400 text-[10px] px-2 py-0.5 rounded border border-slate-800">
                      {p.slides.length} Slides
                    </span>
                  </div>
                  <h3 className="font-bold text-slate-100 group-hover:text-violet-300 transition line-clamp-1">{p.title}</h3>
                  <p className="text-xs text-slate-400 mt-1">Updated {new Date(p.updatedAt).toLocaleDateString()}</p>
                </div>

                <div className="flex justify-between items-center mt-6 pt-3 border-t border-slate-800/60">
                  <span className="text-[10px] bg-violet-950/60 text-violet-300 px-2.5 py-0.5 rounded-full border border-violet-800/40">
                    {p.language}
                  </span>
                  <button 
                    onClick={(e) => handleDelete(p.id, e)}
                    className="p-1.5 text-slate-500 hover:text-red-400 hover:bg-slate-800 rounded-lg transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
