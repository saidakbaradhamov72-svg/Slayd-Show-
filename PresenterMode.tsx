import React, { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { Presentation } from '../types/presentation';

interface PresenterModeProps {
  presentation: Presentation;
  onClose: () => void;
}

export default function PresenterMode({ presentation, onClose }: PresenterModeProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const slide = presentation.slides[currentIndex];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'Space') {
        setCurrentIndex(prev => Math.min(prev + 1, presentation.slides.length - 1));
      } else if (e.key === 'ArrowLeft') {
        setCurrentIndex(prev => Math.max(prev - 1, 0));
      } else if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [presentation.slides.length, onClose]);

  return (
    <div className="fixed inset-0 bg-black z-50 flex flex-col justify-between p-8">
      <button 
        onClick={onClose}
        className="absolute top-6 right-6 p-3 bg-slate-900/80 hover:bg-slate-800 text-white rounded-full transition"
      >
        <X className="w-6 h-6" />
      </button>

      <div className="flex-1 flex items-center justify-center">
        <div 
          className="w-[1000px] h-[562px] rounded-2xl p-12 relative shadow-2xl border border-slate-800"
          style={{ backgroundColor: slide.background }}
        >
          {slide.elements.map((elem) => (
            <div
              key={elem.id}
              className="absolute"
              style={{
                left: `${elem.x * 1.25}px`,
                top: `${elem.y * 1.25}px`,
                width: `${elem.width * 1.25}px`
              }}
            >
              <div 
                style={{ 
                  fontSize: `${(elem.fontSize || 16) * 1.25}px`,
                  color: elem.color || presentation.theme.textColor,
                  fontWeight: elem.fontWeight || 'normal'
                }}
              >
                {elem.content}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Control Toolbar */}
      <div className="flex items-center justify-between text-slate-400 max-w-md mx-auto w-full bg-slate-900/80 px-6 py-3 rounded-full border border-slate-800">
        <button 
          onClick={() => setCurrentIndex(prev => Math.max(prev - 1, 0))}
          className="hover:text-white p-1"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <span className="text-sm font-semibold">
          Slide {currentIndex + 1} of {presentation.slides.length}
        </span>
        <button 
          onClick={() => setCurrentIndex(prev => Math.min(prev + 1, presentation.slides.length - 1))}
          className="hover:text-white p-1"
        >
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
