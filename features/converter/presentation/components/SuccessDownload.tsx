'use client';

import React, { useCallback } from 'react';
import { OutputFormat, OutputFormatLabels, OutputFormatExtensions } from '../../domain/models/ImageFormat';
import { formatBytes } from '../../../../core/utils/formatBytes';

interface SuccessDownloadProps {
  blobUrl: string;
  originalFile: File;
  targetFormat: OutputFormat;
  onReset: () => void;
}

export function SuccessDownload({ blobUrl, originalFile, targetFormat, onReset }: SuccessDownloadProps) {
  const originalExt = originalFile.name.split('.').pop()?.toUpperCase() || 'FILE';
  const newLabel = OutputFormatLabels[targetFormat];
  const newExtension = OutputFormatExtensions[targetFormat];
  const baseName = originalFile.name.replace(/\.[^/.]+$/, '') || 'morpho-converted';
  const newFileName = `${baseName}.${newExtension}`;

  // Programmatic download — creates a temporary anchor, clicks it, then
  // removes it. This guarantees the download fires before any cleanup runs.
  const handleDownload = useCallback(() => {
    const anchor = document.createElement('a');
    anchor.href = blobUrl;
    anchor.download = newFileName;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  }, [blobUrl, newFileName]);

  return (
    <div className="suc-state">
      <div className="suc-icon">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12"/>
        </svg>
      </div>

      <h2 className="suc-title">Conversion Complete!</h2>
      <p className="suc-sub">
        Successfully converted {formatBytes(originalFile.size)} {originalExt} to {newLabel}.
      </p>

      <button onClick={handleDownload} className="dl-btn">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
          <polyline points="7 10 12 15 17 10"/>
          <line x1="12" y1="15" x2="12" y2="3"/>
        </svg>
        Download {newLabel}
      </button>

      <button onClick={onReset} className="rst-btn">
        Convert Another
      </button>
    </div>
  );
}