'use client';

import { strings } from '../../../../../core/strings/en';
import { formatBytes } from '../../../../../core/utils/formatBytes';
import {
    OutputFormatExtensions,
    OutputFormatLabels,
    type OutputFormat,
} from '../../../../../features/converter/domain/models/ImageFormat';

interface SuccessDownloadProps {
  blobUrl: string;
  originalFile: File;
  targetFormat: OutputFormat;
  onReset: () => void;
}

export function SuccessDownload({
  blobUrl,
  originalFile,
  targetFormat,
  onReset,
}: SuccessDownloadProps) {
  const originalExt =
    originalFile.name.split('.').pop()?.toUpperCase() ?? 'FILE';
  const newLabel = OutputFormatLabels[targetFormat];
  const newExtension = OutputFormatExtensions[targetFormat];

  // Fallback for extension-less or dot-prefixed filenames
  const baseName =
    originalFile.name.replace(/\.[^/.]+$/, '') || 'morpho-converted';
  const downloadName = `${baseName}.${newExtension}`;

  return (
    <div
      className="suc-state"
      role="status"
      aria-live="polite"
    >
      {/* Success icon */}
      <div className="suc-icon" aria-hidden="true">
        <svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--ok)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </div>

      <h3 className="suc-title">{strings.success.title}</h3>

      <p className="suc-sub">
        Converted {formatBytes(originalFile.size)} {originalExt} to {newLabel}
      </p>

      {/* Download button */}
      <a
        href={blobUrl}
        download={downloadName}
        className="dl-btn"
        aria-label={`Download converted file as ${newLabel}`}
      >
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
        {strings.success.downloadButton} {newLabel}
      </a>

      {/* Reset button */}
      <button
        className="rst-btn"
        onClick={onReset}
        aria-label="Convert another image"
      >
        {strings.success.resetButton}
      </button>
    </div>
  );
}