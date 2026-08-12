import { Presentation } from '../types/presentation';

const STORAGE_KEY = 'ai_presentations_db';

export const StorageManager = {
  getPresentations: (): Presentation[] => {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  },

  savePresentation: (presentation: Presentation) => {
    const list = StorageManager.getPresentations();
    const index = list.findIndex(p => p.id === presentation.id);
    if (index >= 0) {
      list[index] = presentation;
    } else {
      list.unshift(presentation);
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  },

  deletePresentation: (id: string) => {
    const list = StorageManager.getPresentations().filter(p => p.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  }
};
