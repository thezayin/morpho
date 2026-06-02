'use client';

import { strings } from '../../../../../core/strings/en';
import type { OutputFormat } from '../../../../../features/converter/domain/models/ImageFormat';
import { FileCard } from '../molecules/FileCard';
import { FormatSelect } from '../molecules/FormatSelect';
import { QualitySlider } from '../molecules/QualitySlider';

interface FormatRowProps {
  file: File;
  targetFormat: OutputFormat;
  quality: number;
  isAvifSupported: boolean | null;
  isDisabled?: boolean;
  onFormatChanged: (format: OutputFormat) => void;
  onQualityChanged: (quality: number) => void;
  onRemoveFile: () => void;
}

export function FormatRow({
  file,
  targetFormat,
  quality,
  isAvifSupported,
  isDisabled = false,
  onFormatChanged,
  onQualityChanged,
  onRemoveFile,
}: FormatRowProps) {
  // Derive source format label from file type or extension
  const sourceLabel =
    file.name.split('.').pop()?.toUpperCase() ?? 'FILE';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
      {/* File info card */}
      <FileCard
        file={file}
        isDisabled={isDisabled}
        onRemove={onRemoveFile}
      />

      {/* Format selectors */}
      <div className="fmt-row" style={{ marginTop: '12px' }}>
        {/* Source format — read only, derived from file */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label className="fmt-label">
            {strings.formatSelector.fromLabel}
          </label>
          <div
            className="fmt-sel"
            style={{
              display: 'flex',
              alignItems: 'center',
              opacity: 0.7,
              cursor: 'default',
              userSelect: 'none',
            }}
            aria-label={`Source format: ${sourceLabel}`}
          >
            {sourceLabel}
          </div>
        </div>

        {/* Arrow — static, no swap button since we removed that feature */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginTop: '22px',
            color: 'var(--t3)',
          }}
          aria-hidden="true"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </div>

        {/* Target format selector */}
        <FormatSelect
          label={strings.formatSelector.toLabel}
          value={targetFormat}
          isAvifSupported={isAvifSupported}
          isDisabled={isDisabled}
          onChange={onFormatChanged}
        />
      </div>

      {/* Quality slider — only renders for lossy formats */}
      <QualitySlider
        quality={quality}
        targetFormat={targetFormat}
        isDisabled={isDisabled}
        onChange={onQualityChanged}
      />
    </div>
  );
}