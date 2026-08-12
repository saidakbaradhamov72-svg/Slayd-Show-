import React from 'react';
import { Sparkles, ArrowRight, Layout, Download, Zap } from 'lucide-react';

export default function LandingPage({ onGetStarted }: { onGetStarted: () => void }) {
  return (
    <div className="relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-600/15 blur-[120px] rounded-full pointer-events-none" />

      {/* Hero Section */}
      <div className="max-w-5xl mx-auto px-6 pt-24 pb-16 text-center relative z-10">
        <div className="inline-flex items-center space-x-2 bg-violet-950/60 border border-violet-800/50 px-4 py-1.5 rounded-full text-violet-300 text-xs font-semibold mb-6">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Powered by Gemini AI Engine</span>
        </div>

        <h1 className="text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-tight mb-6">
          Turn Your Ideas Into Stunning Presentations <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-indigo-400">With AI</span>
        </h1>

        <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-8">
          Create professional presentations in minutes. Let AI structure your ideas, design your slides, and turn your content into a beautiful presentation automatically.
        </p>

        <div className="flex items-center justify-center space-x-4">
          <button 
            onClick={onGetStarted}
            className="bg-violet-600 hover:bg-violet-500 text-white font-bold px-8 py-4 rounded-2xl shadow-xl shadow-violet-600/30 transition flex items-center space-x-2"
          >
            <span>Create Presentation</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-slate-800/80">
        <div className="bg-slate-900/40 border border-slate-800 p-6 rounded-2xl">
          <Zap className="w-8 h-8 text-violet-400 mb-4" />
          <h3 className="font-bold text-white text-lg mb-2">Instant Generation</h3>
          <p className="text-slate-400 text-sm">Enter any topic or prompt and receive structured slides with tailored layouts in seconds.</p>
        </div>
        <div className="bg-slate-900/40 border border-slate-800 p-6 rounded-2xl">
          <Layout className="w-8 h-8 text-indigo-400 mb-4" />
          <h3 className="font-bold text-white text-lg mb-2">Smart Visual Layouts</h3>
          <p className="text-slate-400 text-sm">AI optimizes font hierarchy, spacing, bullet points, and speaker notes automatically.</p>
        </div>
        <div className="bg-slate-900/40 border border-slate-800 p-6 rounded-2xl">
          <Download className="w-8 h-8 text-emerald-400 mb-4" />
          <h3 className="font-bold text-white text-lg mb-2">Native PPTX Export</h3>
          <p className="text-slate-400 text-sm">Export real, editable PowerPoint files (.pptx) or present directly from your browser.</p>
        </div>
      </div>
    </div>
  );
}
