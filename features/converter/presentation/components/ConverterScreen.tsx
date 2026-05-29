'use client';

import { useConverter } from '../useConverter';
import { ConvertingProgress } from './ConvertingProgress';
import { DropZone } from './DropZone';
import { FormatSelector } from './FormatSelector';
import { SuccessDownload } from './SuccessDownload';

export function ConverterScreen() {
  const {
    status,
    selectedFile,
    targetFormat,
    isAvifSupported,
    convertedBlobUrl,
    errorMessage,
    onFileDropped,
    onFormatChanged,
    onRemoveFile,
    onConvertClicked,
    onReset
  } = useConverter();

  return (
    <div className="card-wrap" id="upload-card">
      <div className="card-ring"></div>
      <div className="card">
        
        {status === 'idle' && (
          <DropZone onFileDropped={onFileDropped} />
        )}

        {status === 'file_selected' && selectedFile && (
          <FormatSelector
            file={selectedFile}
            targetFormat={targetFormat}
            status={status}
            isAvifSupported={isAvifSupported}
            errorMessage={errorMessage} 
            onFormatChanged={onFormatChanged}
            onRemoveFile={onRemoveFile}
            onConvertClicked={onConvertClicked}
          />
        )}

        {status === 'converting' && selectedFile && (
          <ConvertingProgress />
        )}

        {status === 'success' && convertedBlobUrl && selectedFile && (
          <SuccessDownload
            blobUrl={convertedBlobUrl}
            originalFile={selectedFile} 
            targetFormat={targetFormat}
            onReset={onReset}
          />
        )}
      </div>

      {/* SVG removed — not a supported conversion format */}
      <div className="fmt-pills">
        {['PNG', 'JPG', 'WebP', 'AVIF', 'GIF', 'BMP', 'TIFF', 'ICO'].map(fmt => (
          <span key={fmt} className="fmt-pill">{fmt}</span>
        ))}
      </div>

      <div className="trust-row">
        <div className="trust-item">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--ok)" strokeWidth="2.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>
          No upload required
        </div>
        <span className="trust-sep"></span>
        <div className="trust-item">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--ok)" strokeWidth="2.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>
          Zero quality loss
        </div>
        <span className="trust-sep"></span>
        <div className="trust-item">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--ok)" strokeWidth="2.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>
          100% free
        </div>
      </div>

      <div className="stats-row">
        <div className="stat">
          <p className="stat-n">2M+</p>
          <p className="stat-l">Conversions done</p>
        </div>
        <div className="stat">
          <p className="stat-n">&lt;1s</p>
          <p className="stat-l">Average speed</p>
        </div>
        <div className="stat">
          <p className="stat-n">100%</p>
          <p className="stat-l">Private & local</p>
        </div>
      </div>
      
    </div>
  );
}