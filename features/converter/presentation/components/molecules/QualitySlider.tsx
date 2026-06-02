'use client';

import React, { useMemo } from 'react';
import type { OutputFormat } from '../../../../../features/converter/domain/models/ImageFormat';

// Quality slider is only relevant for lossy formats.
// PNG, GIF, TIFF, ICO, PDF ignore the quality parameter.
const LOSSY_FORMATS: ReadonlySet<OutputFormat> = new Set([
  'image/jpeg',
  'image/webp',
]);

interface QualitySliderProps {
  quality: number;
  targetFormat: OutputFormat;
  isDisabled?: boolean;
  onChange: (quality: number) => void;
}

function getQualityLabel(quality: number): string {
  if (quality <= 50) return 'Small file';
  if (quality <= 79) return 'Balanced';
  if (quality <= 92) return 'High quality';
  return 'Maximum';
}

function estimateOutputSize(fileSize: number, quality: number): string {
  // Rough estimate — actual output varies significantly by image content.
  // JPEG/WebP compression ratios are non-linear.
  const ratio = 0.1 + (quality / 100) * 0.9;
  const estimated = fileSize * ratio;
  if (estimated < 1024) return `~${Math.round(estimated)} B`;
  if (estimated < 1048576) return `~${(estimated / 1024).toFixed(0)} KB`;
  return `~${(estimated / 1048576).toFixed(1)} MB`;
}

export function QualitySlider({
  quality,
  targetFormat,
  isDisabled = false,
  onChange,
}: QualitySliderProps) {
  // Only render for lossy output formats
const qualityLabel = useMemo(() => getQualityLabel(quality), [quality]);

if (!LOSSY_FORMATS.has(targetFormat)) return null;
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(parseInt(e.target.value, 10));
  };

  return (
    <div
      style={{
        marginTop: '12px',
        padding: '12px 14px',
        background: 'var(--sf2)',
        border: '1px solid var(--br)',
        borderRadius: 'var(--r1)',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
      }}
    >
      {/* Header row */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <label
          htmlFor="quality-slider"
          className="fmt-label"
          style={{ marginBottom: 0 }}
        >
          Quality
        </label>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <span
            style={{
              fontSize: '11px',
              color: 'var(--t3)',
              fontWeight: 400,
            }}
          >
            {qualityLabel}
          </span>
          <span
            style={{
              fontFamily: 'var(--fh)',
              fontSize: '14px',
              fontWeight: 700,
              color: 'var(--ac)',
              minWidth: '32px',
              textAlign: 'right',
            }}
          >
            {quality}
          </span>
        </div>
      </div>

      {/* Slider */}
      <input
        id="quality-slider"
        type="range"
        min={1}
        max={100}
        step={1}
        value={quality}
        onChange={handleChange}
        disabled={isDisabled}
        aria-label={`Quality: ${quality} — ${qualityLabel}`}
        aria-valuemin={1}
        aria-valuemax={100}
        aria-valuenow={quality}
        style={{
          width: '100%',
          accentColor: 'var(--ac)',
          cursor: isDisabled ? 'not-allowed' : 'pointer',
          opacity: isDisabled ? 0.5 : 1,
        }}
      />

      {/* Quality markers */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: '10px',
          color: 'var(--t3)',
          letterSpacing: '0.3px',
        }}
        aria-hidden="true"
      >
        <span>Smaller</span>
        <span>Balanced</span>
        <span>Sharper</span>
      </div>
    </div>
  );
}