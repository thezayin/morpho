'use client';

import React from 'react';
import {
    OUTPUT_FORMATS,
    OutputFormatLabels,
    isOutputFormat,
    type OutputFormat,
} from '../../../../../features/converter/domain/models/ImageFormat';

interface FormatSelectProps {
  label: string;
  value: OutputFormat;
  isAvifSupported: boolean | null;
  isDisabled?: boolean;
  onChange: (format: OutputFormat) => void;
}

export function FormatSelect({
  label,
  value,
  isAvifSupported,
  isDisabled = false,
  onChange,
}: FormatSelectProps) {
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    if (isOutputFormat(val)) {
      onChange(val);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
      <label
        className="fmt-label"
        style={{ display: 'block' }}
      >
        {label}
      </label>

      <select
        className="fmt-sel"
        value={value}
        onChange={handleChange}
        disabled={isDisabled}
        aria-label={label}
      >
        {OUTPUT_FORMATS.filter((fmt) => {
          // Hide AVIF completely only if confirmed unsupported
          if (fmt === 'image/avif') return isAvifSupported !== false;
          return true;
        }).map((fmt) => {
          const isAvifChecking = fmt === 'image/avif' && isAvifSupported === null;
          return (
            <option
              key={fmt}
              value={fmt}
              disabled={isAvifChecking}
            >
              {OutputFormatLabels[fmt]}
              {isAvifChecking ? ' (Checking...)' : ''}
            </option>
          );
        })}
      </select>
    </div>
  );
}