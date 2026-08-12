export type LayoutType = 'title' | 'title-content' | 'two-column' | 'stats' | 'quote';

export interface SlideElement {
  id: string;
  type: 'text' | 'heading' | 'image' | 'chart' | 'table' | 'shape';
  content: string;
  x: number;
  y: number;
  width: number;
  height: number;
  fontSize?: number;
  color?: string;
  fontWeight?: string;
  textAlign?: 'left' | 'center' | 'right';
  backgroundColor?: string;
}

export interface Slide {
  id: string;
  order: number;
  title: string;
  subtitle?: string;
  layout: LayoutType;
  elements: SlideElement[];
  speakerNotes: string;
  background: string;
}

export interface ThemeConfig {
  id: string;
  name: string;
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  textColor: string;
  fontFamily: string;
}

export interface Presentation {
  id: string;
  title: string;
  description: string;
  language: string;
  slides: Slide[];
  theme: ThemeConfig;
  createdAt: string;
  updatedAt: string;
}

export interface OutlineItem {
  id: string;
  title: string;
  summary: string;
}
