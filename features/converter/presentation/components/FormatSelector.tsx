'use client';

import { OutputFormat, OutputFormatLabels, OUTPUT_FORMATS, UNSUPPORTED_OUTPUT_FORMATS } from '../../domain/models/ImageFormat';
import { ConverterStatus } from '../ConverterContract';
import { formatBytes } from '../../../../core/utils/formatBytes';

interface FormatSelectorProps {
  file: File;
  targetFormat: OutputFormat;
  status: ConverterStatus;
  isAvifSupported: boolean | null;
  errorMessage?: string | null;
  onFormatChanged: (format: OutputFormat) => void;
  onRemoveFile: () => void;
  onConvertClicked: () => void;
}

function isOutputFormat(value: string): value is OutputFormat {
  return (OUTPUT_FORMATS as readonly string[]).includes(value);
}

export function FormatSelector(props: FormatSelectorProps) {
  if (!props.file) return null;

  const isConverting = props.status === 'converting';
  const isUnsupported = UNSUPPORTED_OUTPUT_FORMATS.has(props.targetFormat);
  const isButtonDisabled = isConverting || isUnsupported;

  const fileExt = props.file.name.split('.').pop()?.toUpperCase() || 'FILE';

  const handleFormatChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    if (isOutputFormat(value)) {
      props.onFormatChanged(value);
    }
  };

  return (
    <div className="flex flex-col gap-4">

      {/* Error banner — intentionally stays visible even while converting
          so the user can read the previous error while the new attempt runs */}
      {props.errorMessage && (
        <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-500 text-sm font-medium text-center mb-2">
          {props.errorMessage}
        </div>
      )}

      {/* File info bar */}
      <div className="fib">
        <div className="fib-ic">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--ac)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
            <rect x="3" y="3" width="18" height="18" rx="2"/>
            <circle cx="8.5" cy="8.5" r="1.5"/>
            <polyline points="21 15 16 10 5 21"/>
          </svg>
        </div>
        <div className="fib-info">
          <p className="fib-name">{props.file.name}</p>
          <p className="fib-meta">{formatBytes(props.file.size)} · {fileExt}</p>
        </div>
        <button
          onClick={props.onRemoveFile}
          className="fib-rm"
          aria-label="Remove file"
          disabled={isConverting}
          aria-disabled={isConverting}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" style={{ display: 'block' }}>
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      </div>

      {/* Format row */}
      <div className="fmt-row" style={{ alignItems: 'center' }}>
        <div>
          <select className="fmt-sel" disabled value={props.file.type || 'unknown'}>
            <option value={props.file.type || 'unknown'}>{fileExt}</option>
          </select>
        </div>

        <div
          className="swap-btn"
          style={{
            cursor: 'default', pointerEvents: 'none', background: 'transparent',
            border: 'none', boxShadow: 'none', color: 'var(--t3)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block', opacity: 0.7 }}>
            <line x1="5" y1="12" x2="19" y2="12"/>
            <polyline points="12 5 19 12 12 19"/>
          </svg>
        </div>

        <div>
          <select
            value={props.targetFormat}
            onChange={handleFormatChange}
            className="fmt-sel"
            disabled={isConverting}
          >
            {OUTPUT_FORMATS.filter(fmt => {
              if (fmt === 'image/avif') return props.isAvifSupported !== false;
              return true;
            }).map(fmt => {
              const unsupported = UNSUPPORTED_OUTPUT_FORMATS.has(fmt);
              const avifChecking = fmt === 'image/avif' && props.isAvifSupported === null;
              return (
                <option
                  key={fmt}
                  value={fmt}
                  disabled={avifChecking || unsupported}
                >
                  {OutputFormatLabels[fmt]}
                  {unsupported ? ' (coming soon)' : ''}
                  {avifChecking ? ' (Checking...)' : ''}
                </option>
              );
            })}
          </select>
        </div>
      </div>

      {/* Convert button */}
      <button
        onClick={props.onConvertClicked}
        className="cvt-btn"
        disabled={isButtonDisabled}
        aria-disabled={isButtonDisabled}
        style={isUnsupported ? { opacity: 0.5, cursor: 'not-allowed' } : undefined}
      >
        {isConverting
          ? 'Converting...'
          : isUnsupported
          ? 'Format coming soon'
          : 'Convert Image →'}
      </button>

    </div>
  );
}