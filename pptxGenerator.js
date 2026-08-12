import pptxgen from 'pptxgenjs';

export async function generatePPTXFile(presentation) {
  const pptx = new pptxgen();
  pptx.author = 'AI Presentation Maker';
  pptx.title = presentation.title;

  presentation.slides.forEach((slide) => {
    const pptxSlide = pptx.addSlide();
    pptxSlide.background = { color: presentation.theme.background.replace('#', '') };

    slide.elements.forEach((elem) => {
      if (elem.type === 'heading' || elem.type === 'text') {
        pptxSlide.addText(elem.content, {
          x: elem.x / 80,
          y: elem.y / 80,
          w: elem.width / 80,
          h: elem.height / 80,
          fontSize: elem.fontSize || 16,
          color: (elem.color || presentation.theme.textColor).replace('#', ''),
          bold: elem.fontWeight === '700' || elem.fontWeight === '900',
          align: elem.textAlign || 'left'
        });
      }
    });

    if (slide.speakerNotes) {
      pptxSlide.addNotes(slide.speakerNotes);
    }
  });

  return await pptx.write({ outputType: 'nodebuffer' });
}
