import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';
import { generatePPTXFile } from './pptxGenerator.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

// STEP 1: Outline Yaratish
app.post('/api/generate-outline', async (req, res) => {
  try {
    const { prompt, slideCount, language, type, tone } = req.body;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Create an outline for a ${slideCount}-slide presentation about: "${prompt}". 
Language: ${language}. Presentation Type: ${type}. Tone: ${tone}.`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            outline: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  title: { type: Type.STRING },
                  summary: { type: Type.STRING }
                },
                required: ['id', 'title', 'summary']
              }
            }
          },
          required: ['title', 'outline']
        }
      }
    });

    res.json(JSON.parse(response.text));
  } catch (error) {
    console.error('Outline generation error:', error);
    res.status(500).json({ error: 'Failed to generate outline from Gemini API' });
  }
});

// STEP 2: To'liq Slaydlarni Ishlab Chiqish
app.post('/api/generate-slides', async (req, res) => {
  try {
    const { title, outline, theme, language } = req.body;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Generate complete slides content based on this outline: ${JSON.stringify(outline)}.
Main Title: "${title}". Language: ${language}. Return highly structured JSON content.`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            slides: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  subtitle: { type: Type.STRING },
                  layout: { type: Type.STRING, enum: ['title', 'title-content', 'two-column', 'stats', 'quote'] },
                  speakerNotes: { type: Type.STRING },
                  bullets: { type: Type.ARRAY, items: { type: Type.STRING } },
                  statNumber: { type: Type.STRING },
                  statLabel: { type: Type.STRING }
                },
                required: ['title', 'layout', 'speakerNotes']
              }
            }
          },
          required: ['slides']
        }
      }
    });

    const parsedData = JSON.parse(response.text);

    // Dynamic Element Mapper
    const generatedSlides = parsedData.slides.map((s, idx) => {
      const elements = [
        {
          id: `elem-title-${idx}`,
          type: 'heading',
          content: s.title,
          x: 40,
          y: 40,
          width: 720,
          height: 60,
          fontSize: 32,
          fontWeight: '700',
          color: theme.primary
        }
      ];

      if (s.subtitle) {
        elements.push({
          id: `elem-sub-${idx}`,
          type: 'text',
          content: s.subtitle,
          x: 40,
          y: 110,
          width: 720,
          height: 40,
          fontSize: 18,
          color: '#6b7280'
        });
      }

      if (s.bullets && s.bullets.length > 0) {
        elements.push({
          id: `elem-body-${idx}`,
          type: 'text',
          content: s.bullets.map(b => `• ${b}`).join('\n\n'),
          x: 40,
          y: 170,
          width: 720,
          height: 250,
          fontSize: 16,
          color: theme.textColor
        });
      }

      if (s.statNumber) {
        elements.push({
          id: `elem-stat-${idx}`,
          type: 'heading',
          content: s.statNumber,
          x: 500,
          y: 170,
          width: 260,
          height: 80,
          fontSize: 54,
          fontWeight: '900',
          color: theme.accent
        });
      }

      return {
        id: `slide-${Date.now()}-${idx}`,
        order: idx + 1,
        title: s.title,
        subtitle: s.subtitle,
        layout: s.layout,
        speakerNotes: s.speakerNotes,
        background: theme.background,
        elements
      };
    });

    res.json({ slides: generatedSlides });
  } catch (error) {
    console.error('Slide content error:', error);
    res.status(500).json({ error: 'Failed to generate slide content' });
  }
});

// STEP 3: Real PPTX Export Gateway
app.post('/api/export/pptx', async (req, res) => {
  try {
    const { presentation } = req.body;
    const buffer = await generatePPTXFile(presentation);

    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.presentationml.presentation');
    res.setHeader('Content-Disposition', `attachment; filename="${encodeURIComponent(presentation.title)}.pptx"`);
    res.send(buffer);
  } catch (error) {
    console.error('Export Error:', error);
    res.status(500).json({ error: 'PPTX Export failed' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Production Presentation Server active on port ${PORT}`));
