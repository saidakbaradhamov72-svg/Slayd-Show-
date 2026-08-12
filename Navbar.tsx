import React from 'react';
import { Sparkles, Sun, Moon, Layout, Settings, LogOut, User as UserIcon } from 'lucide-react';

interface NavbarProps {
  user: { name: string; email: string } | null;
  onLogin: () => void;
  onLogout: () => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  onOpenDashboard: () => void;
  onOpenTemplates: () => void;
  onOpenSettings: () => void;
}

export default function Navbar({
  user,
  onLogin,
  onLogout,
  isDarkMode,
  toggleDarkMode,
  onOpenDashboard,
  onOpenTemplates,
  onOpenSettings
}: NavbarProps) {
  return (
    <nav className="border-b border-slate-800 bg-slate-900/80 backdrop-blur-md sticky top-0 z-50 px-6 py-3 flex items-center justify-between">
      <div className="flex items-center space-x-3 cursor-pointer" onClick={onOpenDashboard}>
        <div className="bg-gradient-to-r from-violet-600 to-indigo-600 p-2 rounded-xl text-white shadow-lg shadow-indigo-500/20">
          <Sparkles className="h-5 w-5" />
        </div>
        <span className="font-bold text-xl bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
          SlideAI<span className="text-violet-500">.saas</span>
        </span>
      </div>

      <div className="flex items-center space-x-4">
        <button onClick={onOpenTemplates} className="text-sm font-medium hover:text-violet-400 transition flex items-center gap-1.5 text-slate-300">
          <Layout className="w-4 h-4" /> Templates
        </button>

        <button onClick={toggleDarkMode} className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition">
          {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        {user ? (
          <div className="flex items-center space-x-3">
            <button onClick={onOpenSettings} className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition">
              <Settings className="w-4 h-4" />
            </button>
            <div className="flex items-center space-x-2 bg-slate-800/80 px-3 py-1.5 rounded-full border border-slate-700">
              <UserIcon className="w-4 h-4 text-violet-400" />
              <span className="text-sm font-medium text-slate-200">{user.name}</span>
            </div>
            <button onClick={onLogout} className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg transition">
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <button 
            onClick={onLogin}
            className="bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold px-4 py-2 rounded-xl shadow-lg shadow-violet-600/30 transition"
          >
            Sign In / Register
          </button>
        )}
      </div>
    </nav>
  );
}
