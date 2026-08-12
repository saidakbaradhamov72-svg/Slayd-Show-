import React from 'react';
import { X, Settings as SettingsIcon } from 'lucide-react';

export default function SettingsModal({ isOpen, onClose }: any) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 relative">
        <button onClick={onClose} className="absolute top-6 right-6 text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
        <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2"><SettingsIcon className="w-5 h-5 text-violet-400" /> Settings</h2>
        <div className="space-y-4 text-xs text-slate-300">
          <div>
            <label className="block text-slate-400 mb-1">API Status</label>
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-emerald-400 font-mono">Gemini AI Backend Connected</div>
          </div>
        </div>
      </div>
    </div>
  );
}
