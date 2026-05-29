'use client';

import { OutputFormat } from '../../../converter/domain/models/ImageFormat';

interface FormatsMatrixProps {
  onFormatChanged: (format: OutputFormat) => void;
}

export function FormatsMatrix({ onFormatChanged }: FormatsMatrixProps) {

  const formats: { from: string; to: string; val: OutputFormat }[] = [
    { from: 'WebP', to: 'PNG',  val: 'image/png'  },
    { from: 'JPG',  to: 'WebP', val: 'image/webp' },
    { from: 'PNG',  to: 'JPG',  val: 'image/jpeg' },
    { from: 'GIF',  to: 'WebP', val: 'image/webp' },
    { from: 'AVIF', to: 'JPG',  val: 'image/jpeg' },
    { from: 'PNG',  to: 'WebP', val: 'image/webp' },
    { from: 'BMP',  to: 'JPG',  val: 'image/jpeg' },
    { from: 'JPG',  to: 'PNG',  val: 'image/png'  },
    { from: 'WebP', to: 'JPG',  val: 'image/jpeg' },
    { from: 'GIF',  to: 'PNG',  val: 'image/png'  },
    { from: 'PNG',  to: 'AVIF', val: 'image/avif' },
    { from: 'JPG',  to: 'AVIF', val: 'image/avif' },
  ];

  const handleScrollToCard = (e: React.MouseEvent, targetVal: OutputFormat) => {
    e.preventDefault();
    onFormatChanged(targetVal);
    const card = document.getElementById('upload-card');
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section id="formats" className="matrix-section">
      <div className="wrap">
        <div className="sec-head">
          <p className="sec-eyebrow">Supported Conversions</p>
          <h2 className="sec-title">Every format. Every direction.</h2>
          <p className="sec-sub">
            Click any conversion below to jump straight to the converter, pre-configured and ready.
          </p>
        </div>
        <div className="conv-pills">
          {formats.map((f, i) => (
           <a 
              key={i}
              href="#"
              className="conv-pill"
              onClick={(e) => handleScrollToCard(e, f.val)}
            >
              {f.from} &rarr; {f.to}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}