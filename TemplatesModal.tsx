import React from 'react';
import { X, Layout } from 'lucide-react';

export default function TemplatesModal({ isOpen, onClose, onSelectTemplate }: any) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full p-6 relative">
        <button onClick={onClose} className="absolute top-6 right-6 text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
        <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2"><Layout className="w-5 h-5 text-violet-400" /> Template Gallery</h2>
        <p className="text-xs text-slate-400 mb-6">Choose a pre-designed SaaS theme template for your next deck.</p>
        <div className="grid grid-cols-2 gap-4">
          {['Modern SaaS Minimal', 'Corporate Deck', 'Medical & AI Tech', 'Creative Dark'].map((t, idx) => (
            <div key={idx} className="bg-slate-950 border border-slate-800 p-4 rounded-xl hover:border-violet-500 cursor-pointer">
              <h4 className="font-bold text-slate-200 text-sm">{t}</h4>
              <p className="text-[11px] text-slate-500 mt-1">Pre-configured design system</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
