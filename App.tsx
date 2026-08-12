import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import Dashboard from './components/Dashboard';
import PresentationEditor from './components/PresentationEditor';
import PresenterMode from './components/PresenterMode';
import TemplatesModal from './components/TemplatesModal';
import SettingsModal from './components/SettingsModal';
import { Presentation } from './types/presentation';
import { StorageManager } from './lib/storage';

export default function App() {
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [currentView, setCurrentView] = useState<'landing' | 'dashboard' | 'editor' | 'present'>('landing');
  const [activePresentation, setActivePresentation] = useState<Presentation | null>(null);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);
  const [isTemplatesOpen, setIsTemplatesOpen] = useState<boolean>(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleLogin = (name = 'Jamshid', email = 'jamshid@example.com') => {
    setUser({ name, email });
    setCurrentView('dashboard');
  };

  const handleOpenEditor = (pres: Presentation) => {
    setActivePresentation(pres);
    setCurrentView('editor');
  };

  const handlePresent = () => {
    if (activePresentation) setCurrentView('present');
  };

  return (
    <div className={`min-h-screen ${isDarkMode ? 'dark bg-slate-950 text-white' : 'bg-slate-50 text-slate-900'} font-sans transition-colors duration-200`}>
      {currentView !== 'present' && (
        <Navbar 
          user={user} 
          onLogin={() => handleLogin()} 
          onLogout={() => { setUser(null); setCurrentView('landing'); }}
          isDarkMode={isDarkMode}
          toggleDarkMode={() => setIsDarkMode(!isDarkMode)}
          onOpenDashboard={() => setCurrentView('dashboard')}
          onOpenTemplates={() => setIsTemplatesOpen(true)}
          onOpenSettings={() => setIsSettingsOpen(true)}
        />
      )}

      {currentView === 'landing' && (
        <LandingPage onGetStarted={() => user ? setCurrentView('dashboard') : handleLogin()} />
      )}

      {currentView === 'dashboard' && (
        <Dashboard 
          user={user!}
          onOpenPresentation={handleOpenEditor}
          onOpenTemplates={() => setIsTemplatesOpen(true)}
        />
      )}

      {currentView === 'editor' && activePresentation && (
        <PresentationEditor 
          presentation={activePresentation}
          onSave={(updated) => {
            setActivePresentation(updated);
            StorageManager.savePresentation(updated);
          }}
          onPresent={handlePresent}
          onBack={() => setCurrentView('dashboard')}
        />
      )}

      {currentView === 'present' && activePresentation && (
        <PresenterMode 
          presentation={activePresentation} 
          onClose={() => setCurrentView('editor')} 
        />
      )}

      <TemplatesModal 
        isOpen={isTemplatesOpen} 
        onClose={() => setIsTemplatesOpen(false)} 
        onSelectTemplate={(pres: Presentation) => {
          setIsTemplatesOpen(false);
          handleOpenEditor(pres);
        }}
      />

      <SettingsModal 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)} 
      />
    </div>
  );
}
