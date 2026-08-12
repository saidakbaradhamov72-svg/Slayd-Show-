import React, { useState } from 'react';
import { 
  Play, Download, ArrowLeft, Plus, 
  MessageSquare, Loader2 
} from 'lucide-react';
import { Presentation, Slide } from '../types/presentation';

interface PresentationEditorProps {
  presentation: Presentation;
  onSave: (p: Presentation) => void;
  onPresent: () => void;
  onBack: () => void;
}

export default function PresentationEditor({ presentation, onSave, onPresent, onBack }: PresentationEditorProps) {
  const [data, setData] = useState<Presentation>(presentation);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [selectedElementId, setSelectedElementId] = useState<string | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const activeSlide = data.slides[activeSlideIndex] || data.slides[0];

  const updateActiveSlide = (newSlide: Slide) => {
    const updatedSlides = [...data.slides];
    updatedSlides[activeSlideIndex] = newSlide;
    const updated = { ...data, slides: updatedSlides, updatedAt: new Date().toISOString() };
    setData(updated);
    onSave(updated);
  };

  const handleTextChange = (elemId: string, newContent: string) => {
    const updatedElements = activeSlide.elements.map(e => e.id === elemId ? { ...e, content: newContent } : e);
    updateActiveSlide({ ...activeSlide, elements: updatedElements });
  };

  const handleExportPPTX = async () => {
    setIsExporting(true);
    try {
      const res = await fetch('http://localhost:5000/api/export/pptx', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ presentation: data })
      });
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${data.title}.pptx`;
      a.click();
    } catch (err) {
      alert('Failed to export PPTX file');
    } finally {
      setIsExporting(false);
    }
  };

  const handleAddSlide = () => {
    const newSlide: Slide = {
      id: `slide-${Date.now()}`,
      order: data.slides.length + 1,
      title: 'New Slide Title',
      layout: 'title-content',
      speakerNotes: 'Notes for presenter',
      background: data.theme.background,
      elements: [
        {
          id: `elem-${Date.now()}-1`,
          type: 'heading',
          content: 'New Slide Title',
          x: 40,
          y: 40,
          width: 720,
          height: 60,
          fontSize: 32,
          color: data.theme.primary
        }
      ]
    };
    const updated = { ...data, slides: [...data.slides, newSlide] };
    setData(updated);
    onSave(updated);
    setActiveSlideIndex(updated.slides.length - 1);
  };

  return (
    <div className="h-[calc(100vh-61px)] flex flex-col bg-slate-950 overflow-hidden">
      {/* Editor TopBar */}
      <div className="h-14 bg-slate-900 border-b border-slate-800 px-6 flex items-center justify-between z-10">
        <div className="flex items-center space-x-4">
          <button onClick={onBack} className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <input 
            type="text" 
            value={data.title}
            onChange={(e) => setData({ ...data, title: e.target.value })}
            className="bg-transparent font-bold text-slate-100 text-sm focus:outline-none border-b border-transparent focus:border-violet-500"
          />
        </div>

        <div className="flex items-center space-x-3">
          <button 
            disabled={isExporting}
            onClick={handleExportPPTX}
            className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-2 rounded-xl border border-slate-700 transition flex items-center space-x-1.5"
          >
            {isExporting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Download className="w-3.5 h-3.5" />}
            <span>Export PPTX</span>
          </button>

          <button 
            onClick={onPresent}
            className="text-xs bg-violet-600 hover:bg-violet-500 text-white font-semibold px-4 py-2 rounded-xl transition flex items-center space-x-1.5 shadow-lg shadow-violet-600/20"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Present</span>
          </button>
        </div>
      </div>

      {/* Editor Main Canvas Body */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar: Thumbnails */}
        <div className="w-64 bg-slate-900/50 border-r border-slate-800 p-4 overflow-y-auto space-y-3">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-semibold text-slate-400">SLIDES</span>
            <button onClick={handleAddSlide} className="p-1 bg-violet-600/20 text-violet-300 hover:bg-violet-600/40 rounded transition">
              <Plus className="w-4 h-4" />
            </button>
          </div>

          {data.slides.map((s, idx) => (
            <div
              key={s.id}
              onClick={() => setActiveSlideIndex(idx)}
              className={`p-3 rounded-xl cursor-pointer border transition ${
                activeSlideIndex === idx 
                  ? 'bg-violet-950/40 border-violet-500 text-white' 
                  : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="font-bold">Slide {idx + 1}</span>
              </div>
              <p className="text-xs truncate font-medium">{s.title}</p>
            </div>
          ))}
        </div>

        {/* Center: Slide Work Canvas */}
        <div className="flex-1 bg-slate-950 p-8 flex items-center justify-center overflow-auto">
          <div 
            className="w-[800px] h-[450px] rounded-2xl p-8 relative shadow-2xl border border-slate-800/80 transition-all"
            style={{ backgroundColor: activeSlide.background }}
          >
            {activeSlide.elements.map((elem) => (
              <div
                key={elem.id}
                onClick={() => setSelectedElementId(elem.id)}
                className={`absolute p-2 rounded-lg cursor-move border ${
                  selectedElementId === elem.id ? 'border-violet-500 bg-violet-500/10' : 'border-transparent'
                }`}
                style={{
                  left: `${elem.x}px`,
                  top: `${elem.y}px`,
                  width: `${elem.width}px`,
                  height: `${elem.height}px`
                }}
              >
                {elem.type === 'heading' || elem.type === 'text' ? (
                  <textarea
                    value={elem.content}
                    onChange={(e) => handleTextChange(elem.id, e.target.value)}
                    className="w-full h-full bg-transparent resize-none focus:outline-none font-semibold"
                    style={{ 
                      fontSize: `${elem.fontSize}px`, 
                      color: elem.color || data.theme.textColor,
                      fontWeight: elem.fontWeight || 'normal'
                    }}
                  />
                ) : null}
              </div>
            ))}
          </div>
        </div>

        {/* Right Sidebar: Properties & Speaker Notes */}
        <div className="w-72 bg-slate-900/50 border-l border-slate-800 p-4 flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-semibold text-slate-400 mb-4 uppercase tracking-wider">Properties</h3>
            {selectedElementId ? (
              <div className="space-y-4">
                <p className="text-xs text-slate-300">Element Selected: <span className="text-violet-400 font-mono">{selectedElementId}</span></p>
                <div>
                  <label className="text-[11px] text-slate-400 block mb-1">Color Override</label>
                  <input 
                    type="color" 
                    onChange={(e) => {
                      const updatedElements = activeSlide.elements.map(el => el.id === selectedElementId ? { ...el, color: e.target.value } : el);
                      updateActiveSlide({ ...activeSlide, elements: updatedElements });
                    }}
                    className="w-full bg-transparent cursor-pointer rounded" 
                  />
                </div>
              </div>
            ) : (
              <p className="text-xs text-slate-500">Click any element on canvas to modify parameters.</p>
            )}
          </div>

          {/* Speaker Notes Block */}
          <div className="pt-4 border-t border-slate-800">
            <div className="flex items-center space-x-2 text-slate-300 text-xs font-bold mb-2">
              <MessageSquare className="w-3.5 h-3.5 text-violet-400" />
              <span>Speaker Notes</span>
            </div>
            <textarea
              value={activeSlide.speakerNotes}
              onChange={(e) => updateActiveSlide({ ...activeSlide, speakerNotes: e.target.value })}
              placeholder="Add speech notes for this slide..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-slate-300 resize-none h-28 focus:outline-none focus:border-violet-500"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
